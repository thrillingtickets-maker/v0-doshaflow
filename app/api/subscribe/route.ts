import { NextResponse } from "next/server"
import { Resend } from "resend"
import { buildPlanEmail, escapeHtml } from "@/lib/plan-email"
import { buildFollowupEmail, followupMailingAddress, FOLLOWUP_DELAY_DAYS } from "@/lib/followup-email"
import { canSignUnsubscribe, unsubscribeUrl } from "@/lib/unsubscribe"
import {
  DOSHA_LETTER_NAMES,
  DOSHA_RESULT_LABELS,
  DOSHA_RESULT_TYPES,
  classifyDoshaResult,
  isDoshaResultType,
  rankDoshas,
  type DoshaResultType,
} from "@/lib/dosha-result"

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const SLUG_PATTERN = /^[a-z0-9-]{1,120}$/
const UTM_PATTERN = /^[A-Za-z0-9._\-+ ]{1,100}$/
// The form ID can be changed in Vercel (KIT_FORM_ID) without a code change.
// 9491836 is the form the site used through October 2026; Kit answered
// "Not Found" for it in December, so check Kit and set the env var.
const DEFAULT_KIT_FORM_ID = "9491836"
const KIT_FORM_ID = /^\d{1,12}$/.test(process.env.KIT_FORM_ID?.trim() ?? "")
  ? (process.env.KIT_FORM_ID as string).trim()
  : DEFAULT_KIT_FORM_ID
const PLAN_FROM = "DoshaFlow <noreply@doshaflow.com>"
const FOLLOWUP_FROM = "Alex at DoshaFlow <noreply@doshaflow.com>"
const FOLLOWUP_REPLY_TO = "alex@doshaflow.com"
const OWNER_NOTICE_TO = "thrillingtickets@gmail.com"
const KIT_API_BASE = "https://api.convertkit.com/v3"
const KIT_SUBSCRIBE_URL = `${KIT_API_BASE}/forms/${KIT_FORM_ID}/subscribe`
const KIT_TIMEOUT_MS = 10_000
const KIT_LOOKUP_TIMEOUT_MS = 5_000
const KIT_METADATA_TTL_MS = 10 * 60 * 1000

const RESULT_TAG_NAMES: Record<DoshaResultType, string> = {
  V: "Dosha: Vata",
  P: "Dosha: Pitta",
  K: "Dosha: Kapha",
  VP: "Dosha: Vata-Pitta",
  VK: "Dosha: Vata-Kapha",
  PK: "Dosha: Pitta-Kapha",
  T: "Dosha: Tridoshic",
}

const CORE_FIELD_KEYS = [
  "dosha_result",
  "primary_dosha",
  "secondary_dosha",
  "vata_percentage",
  "pitta_percentage",
  "kapha_percentage",
  "quiz_source",
] as const

type KitSubscribeResponse = {
  subscription?: {
    id?: number
    state?: string
    subscriber?: { id?: number; state?: string }
  }
  error?: string
  message?: string
}

type QuizResult = {
  resultType: DoshaResultType
  percentages: { vata: number; pitta: number; kapha: number }
  fields: Record<string, string>
}

type ParsedQuiz = { ok: true; quiz: QuizResult | null } | { ok: false; reason: string }

type KitTag = { id: number; name: string }

type KitMetadata = { tags: KitTag[]; fieldKeys: Set<string>; fetchedAt: number }

type ResultTagMatch =
  | { status: "matched"; tag: KitTag; exact: boolean }
  | { status: "missing" }
  | { status: "ambiguous"; candidates: string[] }

let metadataCache: KitMetadata | null = null

const DOSHA_WORDS = new Set(["vata", "pitta", "kapha"])
const TRIDOSHIC_ALIASES = new Set(["tridoshic", "tridosha", "tri doshic", "tri dosha", "tridoshic balanced", "vata kapha pitta"])

/**
 * Reduces a Kit tag name to a canonical result key so existing tags match
 * regardless of prefix, casing, separators, or dual-dosha word order:
 * "Dosha: Vata-Pitta", "vata_pitta", "Pitta Vata type" all become "pitta vata".
 */
function canonicalTagKey(name: string): string | null {
  const words = name
    .toLowerCase()
    .replace(/[^a-z]+/g, " ")
    .split(" ")
    .filter((word) => word && !["dosha", "doshas", "result", "type", "quiz", "prakriti", "constitution"].includes(word))
  if (!words.length) return null
  const phrase = words.join(" ")
  if (TRIDOSHIC_ALIASES.has(phrase)) return "tridoshic"
  if (!words.every((word) => DOSHA_WORDS.has(word))) return null
  const unique = [...new Set(words)].sort()
  return unique.length === 3 ? "tridoshic" : unique.join(" ")
}

function resultCanonicalKey(type: DoshaResultType) {
  return type === "T" ? "tridoshic" : (canonicalTagKey(DOSHA_RESULT_LABELS[type]) as string)
}

/** Picks the existing Kit tag for a result: exact preferred name first, then a single unambiguous variant. */
function matchResultTag(tags: KitTag[], type: DoshaResultType): ResultTagMatch {
  const exact = tags.find((tag) => tag.name.trim().toLowerCase() === RESULT_TAG_NAMES[type].toLowerCase())
  if (exact) return { status: "matched", tag: exact, exact: true }
  const target = resultCanonicalKey(type)
  const candidates = tags.filter((tag) => canonicalTagKey(tag.name) === target)
  if (candidates.length === 1) return { status: "matched", tag: candidates[0], exact: false }
  if (candidates.length > 1) return { status: "ambiguous", candidates: candidates.map((tag) => tag.name).slice(0, 10) }
  return { status: "missing" }
}

/** Tag names are account configuration, not personal data, so dosha-like names are safe to log for diagnosis. */
function doshaLikeTagNames(tags: KitTag[]) {
  return tags
    .map((tag) => tag.name)
    .filter((name) => /vata|pitta|kapha|dosh/i.test(name))
    .slice(0, 20)
}

function maskEmail(email: string) {
  const [local, domain] = email.split("@")
  return `${local.slice(0, 1)}***@${domain}`
}

function logKit(event: string, details: Record<string, unknown>) {
  console.log(JSON.stringify({ scope: "subscribe", provider: "kit", formId: KIT_FORM_ID, event, ...details }))
}

function isPercentage(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= 0 && value <= 100
}

function optionalString(value: unknown, pattern: RegExp, normalize?: (value: string) => string) {
  if (typeof value !== "string") return undefined
  const trimmed = normalize ? normalize(value.trim()) : value.trim()
  return pattern.test(trimmed) ? trimmed : undefined
}

/**
 * Quiz data is optional so the site's other signup forms keep working with
 * just an email. When present, the result is recomputed from the submitted
 * percentages using the quiz's own rule and must match exactly.
 */
function parseQuiz(body: Record<string, unknown>): ParsedQuiz {
  if (body.result_type === undefined) return { ok: true, quiz: null }

  const { result_type, primary_dosha, secondary_dosha, vata_percentage, pitta_percentage, kapha_percentage } = body
  if (!isDoshaResultType(result_type)) return { ok: false, reason: "invalid_result_type" }
  if (!isPercentage(vata_percentage) || !isPercentage(pitta_percentage) || !isPercentage(kapha_percentage)) {
    return { ok: false, reason: "invalid_percentage" }
  }
  const total = vata_percentage + pitta_percentage + kapha_percentage
  if (total < 98 || total > 102) return { ok: false, reason: "percentage_total" }
  if (classifyDoshaResult(vata_percentage, pitta_percentage, kapha_percentage) !== result_type) {
    return { ok: false, reason: "result_mismatch" }
  }

  const [first, second] = rankDoshas(vata_percentage, pitta_percentage, kapha_percentage)
  const primary = DOSHA_LETTER_NAMES[first.key]
  const secondary = DOSHA_LETTER_NAMES[second.key]
  if (primary_dosha !== primary || secondary_dosha !== secondary) {
    return { ok: false, reason: "dosha_rank_mismatch" }
  }

  const fields: Record<string, string> = {
    dosha_result: DOSHA_RESULT_LABELS[result_type],
    primary_dosha: primary,
    secondary_dosha: secondary,
    vata_percentage: String(vata_percentage),
    pitta_percentage: String(pitta_percentage),
    kapha_percentage: String(kapha_percentage),
    quiz_source: optionalString(body.source_article, SLUG_PATTERN, (v) => v.toLowerCase()) ?? "direct",
  }
  // Missing UTMs are omitted, not blanked, so a retake without campaign
  // parameters keeps the subscriber's earlier attribution.
  for (const key of ["utm_source", "utm_medium", "utm_campaign"] as const) {
    const value = optionalString(body[key], UTM_PATTERN)
    if (value) fields[key] = value
  }

  return {
    ok: true,
    quiz: {
      resultType: result_type,
      percentages: { vata: vata_percentage, pitta: pitta_percentage, kapha: kapha_percentage },
      fields,
    },
  }
}

async function kitGet<T>(path: string, apiKey: string): Promise<T> {
  const url = `${KIT_API_BASE}${path}${path.includes("?") ? "&" : "?"}api_key=${encodeURIComponent(apiKey)}`
  const response = await fetch(url, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(KIT_LOOKUP_TIMEOUT_MS),
    cache: "no-store",
  })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  return (await response.json()) as T
}

/** Tag IDs and custom field keys, cached per server instance. */
async function getKitMetadata(apiKey: string): Promise<KitMetadata> {
  if (metadataCache && Date.now() - metadataCache.fetchedAt < KIT_METADATA_TTL_MS) return metadataCache

  const [tagsBody, fieldsBody] = await Promise.all([
    kitGet<{ tags?: { id: number; name: string }[] }>("/tags", apiKey),
    kitGet<{ custom_fields?: { key: string }[] }>("/custom_fields", apiKey),
  ])
  metadataCache = {
    tags: (tagsBody.tags ?? []).filter((tag) => typeof tag?.id === "number" && typeof tag?.name === "string"),
    fieldKeys: new Set((fieldsBody.custom_fields ?? []).map((field) => field.key)),
    fetchedAt: Date.now(),
  }
  return metadataCache
}

/**
 * Adds one tag to an existing subscriber. Only the email is sent (no fields),
 * so this call cannot overwrite the custom fields written by the form subscribe.
 */
async function applyTag(apiKey: string, tagId: number, email: string) {
  const response = await fetch(`${KIT_API_BASE}/tags/${tagId}/subscribe`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ api_key: apiKey, email }),
    signal: AbortSignal.timeout(KIT_LOOKUP_TIMEOUT_MS),
    cache: "no-store",
  })
  const body = (await response.json().catch(() => null)) as KitSubscribeResponse | null
  return {
    ok: response.ok && Boolean(body?.subscription?.id),
    status: response.status,
    kitError: body?.error ?? null,
    kitMessage: typeof body?.message === "string" ? body.message.slice(0, 200) : null,
  }
}

/**
 * Removes any other result tag from a returning subscriber. Kit's v3 API
 * requires the secret key for tag removal, so this only runs when
 * KIT_API_SECRET is configured.
 */
async function removeStaleResultTags(params: {
  apiKey: string
  apiSecret: string
  email: string
  subscriberId: number
  currentTagId: number
  resultTagIds: Set<number>
}) {
  const { tags = [] } = await kitGet<{ tags?: { id: number }[] }>(`/subscribers/${params.subscriberId}/tags`, params.apiKey)
  const stale = tags.map((tag) => tag.id).filter((id) => id !== params.currentTagId && params.resultTagIds.has(id))

  const outcomes = await Promise.allSettled(
    stale.map(async (tagId) => {
      const response = await fetch(`${KIT_API_BASE}/tags/${tagId}/unsubscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ api_secret: params.apiSecret, email: params.email }),
        signal: AbortSignal.timeout(KIT_LOOKUP_TIMEOUT_MS),
        cache: "no-store",
      })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
    }),
  )
  return { staleCount: stale.length, failedCount: outcomes.filter((o) => o.status === "rejected").length }
}

type KitSubscribeResult = {
  ok: boolean
  status: number
  subscription: KitSubscribeResponse["subscription"] | null
  kitError: string | null
  kitMessage: string | null
}

/** Subscribes an email through a Kit form or tag endpoint (same request and response shape). */
async function kitSubscribe(
  url: string,
  apiKey: string,
  email: string,
  fields: Record<string, string> | undefined,
): Promise<KitSubscribeResult> {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      api_key: apiKey,
      email,
      ...(fields && Object.keys(fields).length ? { fields } : {}),
    }),
    signal: AbortSignal.timeout(KIT_TIMEOUT_MS),
    cache: "no-store",
  })
  const body = (await response.json().catch(() => null)) as KitSubscribeResponse | null
  const subscription = body?.subscription ?? null
  return {
    ok: response.ok && Boolean(subscription?.id),
    status: response.status,
    subscription,
    kitError: body?.error ?? null,
    kitMessage: typeof body?.message === "string" ? body.message.slice(0, 200) : null,
  }
}

/**
 * Schedules the one Dosha Kit follow-up for three days from now. Runs only
 * when the site can sign unsubscribe links and has a postal address to put in
 * the email. Returns the Resend id so the plan email's unsubscribe link can
 * cancel it. Never throws.
 */
async function scheduleFollowup(email: string, quiz: QuizResult, maskedEmail: string): Promise<string | null> {
  const mailingAddress = followupMailingAddress()
  if (!process.env.RESEND_API_KEY || !canSignUnsubscribe() || !mailingAddress) {
    logKit("followup_skipped", {
      email: maskedEmail,
      reason: !mailingAddress ? "missing_mailing_address" : !canSignUnsubscribe() ? "missing_api_secret" : "missing_resend_key",
    })
    return null
  }
  try {
    const link = unsubscribeUrl(email)
    const message = buildFollowupEmail({ resultType: quiz.resultType, unsubscribeUrl: link, mailingAddress })
    const sendAt = new Date(Date.now() + FOLLOWUP_DELAY_DAYS * 24 * 60 * 60 * 1000).toISOString()
    const { data, error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
      from: FOLLOWUP_FROM,
      to: email,
      replyTo: FOLLOWUP_REPLY_TO,
      subject: message.subject,
      html: message.html,
      text: message.text,
      scheduledAt: sendAt,
      headers: { "List-Unsubscribe": `<${link}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
    })
    logKit(error ? "followup_schedule_failed" : "followup_scheduled", {
      email: maskedEmail,
      resultType: quiz.resultType,
      ...(error ? { errorName: error.name, errorMessage: error.message?.slice(0, 200) ?? null } : { sendAt }),
    })
    return error ? null : (data?.id ?? null)
  } catch (error) {
    logKit("followup_schedule_failed", {
      email: maskedEmail,
      errorName: error instanceof Error ? error.name : "unknown",
      errorMessage: error instanceof Error ? error.message.slice(0, 200) : null,
    })
    return null
  }
}

/** Emails the visitor the free starter plan for their result. Never throws. */
async function sendPlanEmail(email: string, quiz: QuizResult, maskedEmail: string, followupId: string | null) {
  if (!process.env.RESEND_API_KEY) {
    logKit("plan_email_skipped", { email: maskedEmail, reason: "missing_resend_key" })
    return false
  }
  try {
    const message = buildPlanEmail({
      resultType: quiz.resultType,
      ...quiz.percentages,
      ...(canSignUnsubscribe() ? { unsubscribeUrl: unsubscribeUrl(email, followupId ?? "") } : {}),
    })
    const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
      from: PLAN_FROM,
      to: email,
      subject: message.subject,
      html: message.html,
      text: message.text,
    })
    logKit(error ? "plan_email_failed" : "plan_email_sent", {
      email: maskedEmail,
      resultType: quiz.resultType,
      ...(error ? { errorName: error.name, errorMessage: error.message?.slice(0, 200) ?? null } : {}),
    })
    return !error
  } catch (error) {
    logKit("plan_email_failed", {
      email: maskedEmail,
      errorName: error instanceof Error ? error.name : "unknown",
      errorMessage: error instanceof Error ? error.message.slice(0, 200) : null,
    })
    return false
  }
}

/**
 * When Kit refuses a signup, sends the site owner the address so it can be
 * added by hand instead of being lost. Never throws.
 */
async function sendOwnerNotice(
  email: string,
  quiz: QuizResult | null,
  kit: KitSubscribeResult,
  maskedEmail: string,
) {
  if (!process.env.RESEND_API_KEY) return false
  try {
    const rows = [
      ["Email", email],
      ["Dosha result", quiz ? quiz.fields.dosha_result : "Not from the quiz"],
      ["Kit answer", `${kit.status} ${kit.kitMessage ?? kit.kitError ?? ""}`.trim()],
      ["Kit form ID tried", KIT_FORM_ID],
    ]
    const html = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 560px; margin: 0 auto; padding: 32px; color: #3d2e1e;">
        <h2 style="margin: 0 0 12px; font-size: 20px;">Kit didn't save a DoshaFlow signup</h2>
        <p style="margin: 0 0 20px; line-height: 1.6;">Someone signed up on doshaflow.com, but Kit refused it. Add this address in Kit by hand, and check the form ID in Vercel (KIT_FORM_ID).</p>
        <table style="width: 100%; border-collapse: collapse;">
          ${rows
            .map(
              ([label, value]) =>
                `<tr><td style="padding: 10px 0; border-bottom: 1px solid #eee; font-weight: 600; width: 160px;">${escapeHtml(label)}</td><td style="padding: 10px 0; border-bottom: 1px solid #eee;">${escapeHtml(value)}</td></tr>`,
            )
            .join("")}
        </table>
      </div>`
    const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
      from: PLAN_FROM,
      to: OWNER_NOTICE_TO,
      subject: "DoshaFlow signup Kit didn't save",
      html,
    })
    logKit(error ? "owner_notice_failed" : "owner_notice_sent", { email: maskedEmail })
    return !error
  } catch {
    logKit("owner_notice_failed", { email: maskedEmail })
    return false
  }
}

/**
 * Tells the site owner each time a quiz taker leaves their email on the
 * results page and Kit saves it. The completion notice goes out before anyone
 * can type an email, so this is where the address shows up. Never throws, so
 * a failed notice can't affect the signup.
 */
async function sendSignupNotice(email: string, quiz: QuizResult, maskedEmail: string) {
  if (!process.env.RESEND_API_KEY) return false
  try {
    const when = new Date().toLocaleString("en-US", {
      timeZone: "America/Los_Angeles",
      dateStyle: "medium",
      timeStyle: "short",
    })
    const rows = [
      ["Email", email],
      ["Dosha result", quiz.fields.dosha_result],
      ["Percentages", `Vata ${quiz.percentages.vata}% / Pitta ${quiz.percentages.pitta}% / Kapha ${quiz.percentages.kapha}%`],
      ["Signed up", `${when} PT`],
      ...(quiz.fields.quiz_source && quiz.fields.quiz_source !== "direct"
        ? [["Came from article", quiz.fields.quiz_source]]
        : []),
    ]
    const html = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 560px; margin: 0 auto; padding: 32px; color: #3d2e1e;">
        <h2 style="margin: 0 0 12px; font-size: 20px;">New DoshaFlow quiz signup</h2>
        <p style="margin: 0 0 20px; line-height: 1.6;">A quiz taker left their email on the results page. They're saved in Kit and their plan email is on its way.</p>
        <table style="width: 100%; border-collapse: collapse;">
          ${rows
            .map(
              ([label, value]) =>
                `<tr><td style="padding: 10px 0; border-bottom: 1px solid #eee; font-weight: 600; width: 140px;">${escapeHtml(label)}</td><td style="padding: 10px 0; border-bottom: 1px solid #eee;">${escapeHtml(value)}</td></tr>`,
            )
            .join("")}
        </table>
      </div>`
    const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
      from: PLAN_FROM,
      to: OWNER_NOTICE_TO,
      subject: `New DoshaFlow quiz signup: ${quiz.fields.dosha_result}`,
      html,
    })
    logKit(error ? "signup_notice_failed" : "signup_notice_sent", { email: maskedEmail })
    return !error
  } catch {
    logKit("signup_notice_failed", { email: maskedEmail })
    return false
  }
}

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    const parsed: unknown = await request.json()
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("not an object")
    body = parsed as Record<string, unknown>
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 })
  }

  const { email } = body
  if (typeof email !== "string" || email.length > 254 || !EMAIL_PATTERN.test(email.trim())) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 })
  }

  const quizResult = parseQuiz(body)
  if (!quizResult.ok) {
    logKit("quiz_payload_rejected", { reason: quizResult.reason })
    return NextResponse.json(
      { error: "We couldn't save your quiz result. Please retake the quiz and try again." },
      { status: 400 },
    )
  }
  const quiz = quizResult.quiz

  const apiKey = process.env.KIT_API_KEY
  if (!apiKey) {
    logKit("missing_api_key", {})
    return NextResponse.json({ error: "Signup is temporarily unavailable." }, { status: 503 })
  }

  const normalizedEmail = email.trim().toLowerCase()
  const maskedEmail = maskEmail(normalizedEmail)
  const startedAt = Date.now()

  let kitFields: Record<string, string> | undefined
  let resultTagId: number | undefined
  let resultTagName: string | undefined
  let resultTagIds = new Set<number>()
  let personalizationIssues: string[] = []

  if (quiz) {
    try {
      const metadata = await getKitMetadata(apiKey)
      kitFields = Object.fromEntries(Object.entries(quiz.fields).filter(([key]) => metadata.fieldKeys.has(key)))
      const missingFields = Object.keys(quiz.fields).filter((key) => !metadata.fieldKeys.has(key))
      const missingCore = CORE_FIELD_KEYS.filter((key) => !metadata.fieldKeys.has(key))
      const match = matchResultTag(metadata.tags, quiz.resultType)
      resultTagIds = new Set(
        DOSHA_RESULT_TYPES.map((type) => matchResultTag(metadata.tags, type))
          .filter((m): m is Extract<ResultTagMatch, { status: "matched" }> => m.status === "matched")
          .map((m) => m.tag.id),
      )
      if (missingFields.length) logKit("custom_fields_missing", { email: maskedEmail, missingFields })
      if (missingCore.length) personalizationIssues.push("missing_core_fields")
      if (match.status === "matched") {
        resultTagId = match.tag.id
        resultTagName = match.tag.name
      } else {
        logKit(match.status === "ambiguous" ? "result_tag_ambiguous" : "result_tag_missing", {
          email: maskedEmail,
          resultType: quiz.resultType,
          expectedTagName: RESULT_TAG_NAMES[quiz.resultType],
          ...(match.status === "ambiguous" ? { candidates: match.candidates } : {}),
          totalTags: metadata.tags.length,
          doshaLikeTags: doshaLikeTagNames(metadata.tags),
        })
        personalizationIssues.push(match.status === "ambiguous" ? "ambiguous_result_tag" : "missing_result_tag")
      }
    } catch (error) {
      logKit("metadata_lookup_failed", {
        email: maskedEmail,
        errorName: error instanceof Error ? error.name : "unknown",
        errorMessage: error instanceof Error ? error.message.slice(0, 200) : null,
      })
      personalizationIssues = ["metadata_lookup_failed"]
    }
  }

  try {
    const formResult = await kitSubscribe(KIT_SUBSCRIBE_URL, apiKey, normalizedEmail, kitFields)
    let kitResult = formResult
    let subscribedVia: "form" | "tag" | null = formResult.ok ? "form" : null

    if (!formResult.ok) {
      logKit("subscribe_failed", {
        status: formResult.status,
        durationMs: Date.now() - startedAt,
        email: maskedEmail,
        kitError: formResult.kitError,
        kitMessage: formResult.kitMessage,
        hasSubscription: false,
        withQuizData: Boolean(quiz),
      })
      // A 404 means Kit no longer has this form. Quiz signups can still be
      // saved by subscribing straight to their existing result tag, which
      // creates the subscriber in Kit with the same custom fields.
      if (formResult.status === 404 && quiz && resultTagId) {
        const tagResult = await kitSubscribe(
          `${KIT_API_BASE}/tags/${resultTagId}/subscribe`,
          apiKey,
          normalizedEmail,
          kitFields,
        )
        logKit(tagResult.ok ? "form_missing_tag_fallback_ok" : "form_missing_tag_fallback_failed", {
          email: maskedEmail,
          tagId: resultTagId,
          status: tagResult.status,
          ...(tagResult.ok ? {} : { kitError: tagResult.kitError, kitMessage: tagResult.kitMessage }),
        })
        if (tagResult.ok) {
          kitResult = tagResult
          subscribedVia = "tag"
        }
      }
    }

    // The visitor asked for their plan, so it goes out whether or not Kit
    // saved them. Kit's free plan has no automations that could send it.
    // The day-3 Dosha Kit follow-up is switched off while DoshaFlow carries no
    // paid offers (Dec 31, 2026). scheduleFollowup stays for when it returns.
    const followupId: string | null = null
    const planSent = quiz ? await sendPlanEmail(normalizedEmail, quiz, maskedEmail, followupId) : false

    const subscription = kitResult.subscription
    if (!subscribedVia || !subscription) {
      // Keep the lead: tell the owner so the address can be added to Kit by hand.
      const noticeSent = await sendOwnerNotice(normalizedEmail, quiz, formResult, maskedEmail)
      if (!planSent && !noticeSent) {
        return NextResponse.json(
          { error: "We couldn't complete your signup. Please try again." },
          { status: 502 },
        )
      }
      return NextResponse.json({ success: true, personalized: false, saved: false, planSent })
    }

    // A form with double opt-in returns state "inactive" until the subscriber
    // clicks the confirmation email; Kit only counts them once confirmed.
    logKit("subscribe_ok", {
      status: kitResult.status,
      durationMs: Date.now() - startedAt,
      email: maskedEmail,
      via: subscribedVia,
      subscriptionId: subscription.id,
      subscriptionState: subscription.state ?? null,
      subscriberId: subscription.subscriber?.id ?? null,
      subscriberState: subscription.subscriber?.state ?? null,
      resultType: quiz?.resultType ?? null,
      fieldsSent: kitFields ? Object.keys(kitFields) : [],
    })

    // Let the owner know who signed up. This runs after Kit has saved them and
    // never throws, so it can't block or undo the signup.
    if (quiz) await sendSignupNotice(normalizedEmail, quiz, maskedEmail)

    // Tagging runs only after the subscriber and fields are saved; any failure
    // here is logged and reported as partial, never as a failed signup. A
    // signup saved through the result tag already has it.
    let tagApplied = subscribedVia === "tag"
    if (quiz && resultTagId && !tagApplied) {
      try {
        const tagResult = await applyTag(apiKey, resultTagId, normalizedEmail)
        tagApplied = tagResult.ok
        logKit(tagResult.ok ? "result_tag_applied" : "result_tag_failed", {
          email: maskedEmail,
          resultType: quiz.resultType,
          tagId: resultTagId,
          tagName: resultTagName,
          status: tagResult.status,
          ...(tagResult.ok ? {} : { kitError: tagResult.kitError, kitMessage: tagResult.kitMessage }),
        })
        if (!tagResult.ok) personalizationIssues.push("result_tag_failed")
      } catch (error) {
        logKit("result_tag_failed", {
          email: maskedEmail,
          resultType: quiz.resultType,
          tagId: resultTagId,
          tagName: resultTagName,
          errorName: error instanceof Error ? error.name : "unknown",
          errorMessage: error instanceof Error ? error.message.slice(0, 200) : null,
        })
        personalizationIssues.push("result_tag_failed")
      }
    }

    const subscriberId = subscription.subscriber?.id
    const apiSecret = process.env.KIT_API_SECRET
    if (quiz && resultTagId && tagApplied && resultTagIds.size > 1) {
      if (!apiSecret) {
        logKit("stale_tag_cleanup_skipped", { email: maskedEmail, reason: "missing_api_secret" })
      } else if (!subscriberId) {
        logKit("stale_tag_cleanup_skipped", { email: maskedEmail, reason: "missing_subscriber_id" })
      } else {
        try {
          const cleanup = await removeStaleResultTags({
            apiKey,
            apiSecret,
            email: normalizedEmail,
            subscriberId,
            currentTagId: resultTagId,
            resultTagIds,
          })
          logKit(cleanup.failedCount ? "stale_tag_cleanup_partial" : "stale_tag_cleanup_ok", {
            email: maskedEmail,
            ...cleanup,
          })
          if (cleanup.failedCount) personalizationIssues.push("stale_tag_cleanup_failed")
        } catch (error) {
          logKit("stale_tag_cleanup_failed", {
            email: maskedEmail,
            errorName: error instanceof Error ? error.name : "unknown",
            errorMessage: error instanceof Error ? error.message.slice(0, 200) : null,
          })
          personalizationIssues.push("stale_tag_cleanup_failed")
        }
      }
    }

    const personalized = Boolean(quiz) && personalizationIssues.length === 0
    if (quiz && !personalized) {
      logKit("personalization_partial", { email: maskedEmail, resultType: quiz.resultType, issues: personalizationIssues })
    }

    return NextResponse.json({ success: true, personalized, saved: true, planSent })
  } catch (error) {
    logKit("subscribe_error", {
      durationMs: Date.now() - startedAt,
      email: maskedEmail,
      errorName: error instanceof Error ? error.name : "unknown",
      errorMessage: error instanceof Error ? error.message.slice(0, 200) : null,
    })
    return NextResponse.json(
      { error: "We couldn't complete your signup. Please try again." },
      { status: 500 },
    )
  }
}
