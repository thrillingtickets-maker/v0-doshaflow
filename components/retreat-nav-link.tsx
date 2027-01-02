"use client"

import Link from "next/link"
import type { CSSProperties, ReactNode } from "react"
import { trackEvent } from "@/lib/analytics"

// Link on the retreat day navigation that records which way readers go,
// so paid and social traffic can be judged by how many keep reading.
export function RetreatNavLink({
  href,
  direction,
  fromSlug,
  style,
  children,
}: {
  href: string
  direction: "next" | "prev" | "all"
  fromSlug: string
  style?: CSSProperties
  children: ReactNode
}) {
  return (
    <Link
      href={href}
      style={style}
      data-retreat-nav={direction}
      onClick={() => trackEvent("retreat_day_nav_click", { direction, from: fromSlug })}
    >
      {children}
    </Link>
  )
}
