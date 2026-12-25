"use client"

import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import Script from "next/script"
import { PINTEREST_TAG_ID, pinterestTrack, visitorOptedOut } from "@/lib/pinterest-tag"

/**
 * Loads the Pinterest base tag and records a page visit on the first load and
 * on every client-side navigation. Skipped for visitors whose browser sends
 * Global Privacy Control or Do Not Track.
 */
export function PinterestTag() {
  const pathname = usePathname()
  const [enabled, setEnabled] = useState(false)
  const lastPath = useRef<string | null>(null)

  useEffect(() => {
    setEnabled(!visitorOptedOut())
  }, [])

  useEffect(() => {
    if (!enabled || lastPath.current === pathname) return
    const firstLoad = lastPath.current === null
    lastPath.current = pathname
    if (firstLoad) return // the base code below records the first page itself
    const w = window as Window & { pintrk?: (...args: unknown[]) => void }
    try {
      w.pintrk?.("page")
    } catch {
      return
    }
    pinterestTrack("pagevisit")
  }, [enabled, pathname])

  if (!enabled) return null

  return (
    <Script id="pinterest-tag" strategy="afterInteractive">
      {`!function(e){if(!window.pintrk){window.pintrk=function(){window.pintrk.queue.push(Array.prototype.slice.call(arguments))};var n=window.pintrk;n.queue=[],n.version="3.0";var t=document.createElement("script");t.async=!0,t.src=e;var r=document.getElementsByTagName("script")[0];r.parentNode.insertBefore(t,r)}}("https://s.pinimg.com/ct/core.js");
pintrk('load', '${PINTEREST_TAG_ID}');
pintrk('page');
pintrk('track', 'pagevisit');`}
    </Script>
  )
}
