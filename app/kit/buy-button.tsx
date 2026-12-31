"use client"

import type { MouseEvent } from "react"
import { KIT_CHECKOUT_URL } from "@/lib/kit"
import { pinterestTrack } from "@/lib/pinterest-tag"

// Rampify's tracker (loaded in app/layout.tsx) exposes window.rampify.
// A click on the buy button is logged as a "purchase" goal so Rampify can show
// which page or article each kit buyer started on. Gumroad still counts the
// actual sales; this counts clicks through to checkout.
type Rampify = { trackConversion?: (opts: { label: string }) => void }

const CONVERSION_LABEL = "purchase_dosha_kit"

export function BuyButton({ className = "" }: { className?: string }) {
  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    // A click through to Gumroad, where the kit is free (a $0 product since
    // Dec 31, 2026), so it's an add-to-cart worth $0.
    pinterestTrack("addtocart", { value: 0, currency: "USD", order_quantity: 1 })
    const rampify = (window as unknown as { rampify?: Rampify }).rampify
    if (!rampify?.trackConversion) return
    try {
      rampify.trackConversion({ label: CONVERSION_LABEL })
    } catch {
      return
    }
    // For a plain left click, give the tracker a moment to send the event
    // before the browser leaves for Gumroad. New-tab and modified clicks
    // keep their normal behaviour.
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    window.setTimeout(() => {
      window.location.href = KIT_CHECKOUT_URL
    }, 150)
  }

  return (
    <a
      href={KIT_CHECKOUT_URL}
      onClick={handleClick}
      className={`inline-block rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-sm hover:opacity-90 ${className}`}
    >
      Get My Free Dosha Kit
    </a>
  )
}
