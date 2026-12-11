"use client"

import { LazyMotion, domAnimation } from "framer-motion"

// Loads only the animation features the site uses (animate, whileInView,
// exit, hover/tap) instead of the full framer-motion bundle. Components use
// the lightweight `m` element in place of `motion`. Rampify spec 357b89a7.
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <LazyMotion features={domAnimation}>{children}</LazyMotion>
}
