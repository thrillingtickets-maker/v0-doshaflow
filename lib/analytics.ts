import { track } from "@vercel/analytics"
import { pinterestTrack } from "@/lib/pinterest-tag"

export type AnalyticsEvent =
  | "quiz_page_view"
  | "quiz_start"
  | "quiz_question_progress"
  | "quiz_complete"
  | "quiz_result_view"
  | "email_capture_view"
  | "email_capture_submit"
  | "email_gate_skip"
  | "kit_offer_click"
  | "guide_next_step_click"
  | "retreat_day_nav_click"

type PropertyValue = string | number | boolean | null | undefined
export type EventProperties = Record<string, PropertyValue>

const SLUG_PATTERN = /^[a-z0-9-]{1,120}$/
const LANDING_KEY = "df_landing_page"

type AnalyticsWindow = Window & {
  va?: (...params: unknown[]) => void
  vaq?: unknown[][]
}

/**
 * `track()` silently drops events when `window.va` is undefined, and <Analytics />
 * only creates it in its own mount effect, which runs after page effects
 * (it renders after {children}). Mirror the library's queue stub so events
 * fired on mount are buffered and flushed once the script loads.
 */
function ensureAnalyticsQueue() {
  if (typeof window === "undefined") return
  const w = window as AnalyticsWindow
  if (w.va) return
  w.va = (...params: unknown[]) => {
    ;(w.vaq = w.vaq || []).push(params)
  }
}

/**
 * Single entry point for product analytics. Events go to Vercel Web Analytics
 * (already mounted in app/layout.tsx). To add or swap a provider, change only
 * this function. Never pass personal data (email addresses, free text) here.
 */
export function trackEvent(name: AnalyticsEvent, properties: EventProperties = {}) {
  const clean: Record<string, string | number | boolean | null> = {}
  for (const [key, value] of Object.entries(properties)) {
    if (value !== undefined && value !== "") clean[key] = value
  }
  try {
    ensureAnalyticsQueue()
    track(name, clean)
  } catch {
    // Analytics must never break the page.
  }
}

type RampifyWindow = Window & { rampify?: { trackConversion?: (opts: { label: string }) => void } }

/**
 * Records a goal in Rampify (tracker loaded in app/layout.tsx), so Rampify can
 * show which article or search a signup started from. The label's first word
 * is the goal Rampify files it under (signup, waitlist, purchase).
 */
export function trackConversion(label: string) {
  if (typeof window === "undefined") return
  // Email signups also count as a Pinterest "lead", so ads can be judged by signups.
  if (label.startsWith("signup")) pinterestTrack("lead", { lead_type: label })
  try {
    ;(window as RampifyWindow).rampify?.trackConversion?.({ label })
  } catch {
    // Analytics must never break the page.
  }
}

export function sanitizeSourceSlug(value: string | null | undefined): string | undefined {
  if (!value) return undefined
  const slug = value.trim().toLowerCase()
  return SLUG_PATTERN.test(slug) ? slug : undefined
}

export function quizHrefForArticle(slug: string) {
  const safe = sanitizeSourceSlug(slug)
  return safe ? `/quiz?source=${safe}` : "/quiz"
}

function trimParam(value: string | null) {
  return value ? value.slice(0, 100) : undefined
}

/**
 * Attribution context for the current visit. Referrer is reduced to origin +
 * path (no query string) and landing page is kept only for this browser tab
 * session, so no persistent identifier is created.
 */
export function getAttribution(): EventProperties {
  if (typeof window === "undefined") return {}
  const params = new URLSearchParams(window.location.search)

  let referrer: string | undefined
  try {
    if (document.referrer) {
      const ref = new URL(document.referrer)
      referrer = `${ref.origin}${ref.pathname}`
    }
  } catch {
    referrer = undefined
  }

  let landingPage: string | undefined
  try {
    landingPage = sessionStorage.getItem(LANDING_KEY) ?? undefined
    if (!landingPage) {
      landingPage = window.location.pathname
      sessionStorage.setItem(LANDING_KEY, landingPage)
    }
  } catch {
    landingPage = window.location.pathname
  }

  return {
    referrer,
    landing_page: landingPage,
    source_article: sanitizeSourceSlug(params.get("source")),
    utm_source: trimParam(params.get("utm_source")),
    utm_medium: trimParam(params.get("utm_medium")),
    utm_campaign: trimParam(params.get("utm_campaign")),
  }
}
