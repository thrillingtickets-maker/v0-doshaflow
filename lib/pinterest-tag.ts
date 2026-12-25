// Pinterest tag for the DoshaFlow ads account. It measures which Pinterest ads
// lead to visits, email signups and Dosha Kit clicks. The tag ID is public (it
// ships in every page); never put the Conversions API access token in code.
export const PINTEREST_TAG_ID = "2613744259754"

type PinterestEventData = Record<string, string | number>
type PintrkWindow = Window & { pintrk?: (...args: unknown[]) => void }

/** Sends one Pinterest event if the tag loaded. Never sends emails or free text. */
export function pinterestTrack(event: "pagevisit" | "lead" | "addtocart", data: PinterestEventData = {}) {
  if (typeof window === "undefined") return
  try {
    ;(window as PintrkWindow).pintrk?.("track", event, data)
  } catch {
    // Ad measurement must never break the page.
  }
}

/** True when the browser asks sites not to share or sell its data. */
export function visitorOptedOut() {
  if (typeof navigator === "undefined") return true
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean }
  return nav.globalPrivacyControl === true || nav.doNotTrack === "1"
}
