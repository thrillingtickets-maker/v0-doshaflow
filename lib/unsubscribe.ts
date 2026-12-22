// Signed unsubscribe links for emails the site sends itself (Resend).
// The signature uses KIT_API_SECRET, which only the server has, so nobody can
// build a link that unsubscribes someone else.
import { createHmac, timingSafeEqual } from "node:crypto"

const SITE = "https://www.doshaflow.com"
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const ID_PATTERN = /^[A-Za-z0-9-]{1,64}$/

function secret() {
  return process.env.KIT_API_SECRET?.trim() || ""
}

function sign(email: string, followupId: string) {
  return createHmac("sha256", secret()).update(`unsubscribe|${email}|${followupId}`).digest("base64url")
}

export function canSignUnsubscribe() {
  return secret().length > 0
}

/** A link that unsubscribes this address and, if given, cancels the scheduled follow-up. */
export function unsubscribeUrl(email: string, followupId = "") {
  const params = new URLSearchParams({ e: email, t: sign(email, followupId) })
  if (followupId) params.set("f", followupId)
  return `${SITE}/api/unsubscribe?${params.toString()}`
}

export type UnsubscribeRequest = { email: string; followupId: string }

export function verifyUnsubscribe(params: URLSearchParams): UnsubscribeRequest | null {
  if (!canSignUnsubscribe()) return null
  const email = (params.get("e") ?? "").trim().toLowerCase()
  const followupId = params.get("f") ?? ""
  const token = params.get("t") ?? ""
  if (!EMAIL_PATTERN.test(email) || email.length > 254) return null
  if (followupId && !ID_PATTERN.test(followupId)) return null
  const expected = Buffer.from(sign(email, followupId))
  const given = Buffer.from(token)
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null
  return { email, followupId }
}
