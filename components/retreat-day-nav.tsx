import type { CSSProperties } from "react"
import Link from "next/link"
import { RetreatNavLink } from "@/components/retreat-nav-link"
import { getPostBySlug } from "@/lib/posts"
import { RETREAT_DAYS, RETREAT_LENGTH, getRetreatDay, type RetreatDay } from "@/lib/retreat-days"

const box: CSSProperties = {
  margin: "0 0 40px",
  padding: "22px 26px",
  borderRadius: "14px",
  background: "#f6efe4",
  border: "1px solid #e6dac8",
}

const eyebrow: CSSProperties = {
  fontSize: "12px",
  letterSpacing: "0.14em",
  textTransform: "uppercase",
  color: "#b5763a",
  fontWeight: 600,
  margin: "0 0 8px",
}

/** "Day N of 14" summary shown above a Retreat Journal entry. */
export function RetreatDayGlance({ slug }: { slug: string }) {
  const day = getRetreatDay(slug)
  if (!day) return null
  return (
    <aside aria-label={`Retreat Journal, day ${day.day} of ${RETREAT_LENGTH}`} style={box}>
      <div style={eyebrow}>
        Retreat Journal &middot; Day {day.day} of {RETREAT_LENGTH}
      </div>
      <div style={{ fontSize: "16px", lineHeight: 1.6, color: "#3a2a1a", margin: "0 0 8px" }}>{day.summary}</div>
      <div style={{ fontSize: "14px", lineHeight: 1.6, color: "#8a7660", margin: 0 }}>
        <strong style={{ background: "none", padding: 0, color: "#5a4a38" }}>In this entry:</strong>{" "}
        {day.treatments.join(", ")}.{" "}
        <Link href="/journal" style={{ color: "#8a5a23" }}>
          See all 14 days and the treatments explained
        </Link>
      </div>
    </aside>
  )
}

/** Next / previous day links at the end of a Retreat Journal entry. Clicks are
 * counted (retreat_day_nav_click) so ad and social traffic can be judged by how
 * many readers keep going. */
export function RetreatDayPager({ slug }: { slug: string }) {
  const day = getRetreatDay(slug)
  if (!day) return null
  const prev = RETREAT_DAYS.find((d) => d.day === day.day - 1)
  const next = RETREAT_DAYS.find((d) => d.day === day.day + 1)
  const shortTitle = (d: RetreatDay) => (getPostBySlug(d.slug)?.title ?? `Day ${d.day}`).replace(/^Day\s+\d+:\s*/, "")
  return (
    <nav
      aria-label="Retreat Journal days"
      style={{ margin: "56px 0 8px", padding: "24px", borderRadius: "14px", background: "#f7efe3", border: "1px solid #e8d9c5" }}
    >
      <div style={eyebrow}>
        Retreat Journal &middot; Day {day.day} of {RETREAT_LENGTH}
      </div>
      <div style={{ display: "grid", gap: "12px", marginTop: "14px" }}>
        {next ? (
          <RetreatNavLink
            href={`/blog/${next.slug}`}
            direction="next"
            fromSlug={slug}
            style={{ display: "block", padding: "16px 18px", borderRadius: "10px", background: "#2c1a0e", color: "#fdf8f1", textDecoration: "none" }}
          >
            <span style={{ display: "block", fontSize: "12px", opacity: 0.75, marginBottom: "4px" }}>
              Next: Day {next.day} {"\u2192"}
            </span>
            <span style={{ fontFamily: "'Lora', Georgia, serif", fontSize: "17px", lineHeight: 1.35 }}>{shortTitle(next)}</span>
          </RetreatNavLink>
        ) : (
          <RetreatNavLink
            href="/journal"
            direction="all"
            fromSlug={slug}
            style={{ display: "block", padding: "16px 18px", borderRadius: "10px", background: "#2c1a0e", color: "#fdf8f1", textDecoration: "none" }}
          >
            <span style={{ display: "block", fontSize: "12px", opacity: 0.75, marginBottom: "4px" }}>That was the last day</span>
            <span style={{ fontFamily: "'Lora', Georgia, serif", fontSize: "17px", lineHeight: 1.35 }}>
              The whole journal, and what each treatment is
            </span>
          </RetreatNavLink>
        )}
        {prev && (
          <RetreatNavLink
            href={`/blog/${prev.slug}`}
            direction="prev"
            fromSlug={slug}
            style={{ display: "block", padding: "12px 18px", borderRadius: "10px", border: "1px solid #d8c3a6", color: "#2c1a0e", textDecoration: "none", fontSize: "15px" }}
          >
            {"\u2190"} Day {prev.day}: {shortTitle(prev)}
          </RetreatNavLink>
        )}
        {next && (
          <RetreatNavLink
            href="/journal"
            direction="all"
            fromSlug={slug}
            style={{ fontSize: "14px", color: "#8a5a23", textDecoration: "underline", textUnderlineOffset: "3px" }}
          >
            See all {RETREAT_LENGTH} days
          </RetreatNavLink>
        )}
      </div>
    </nav>
  )
}
