import type { CSSProperties } from "react"
import Link from "next/link"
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

/** Previous / next day links at the end of a Retreat Journal entry. */
export function RetreatDayPager({ slug }: { slug: string }) {
  const day = getRetreatDay(slug)
  if (!day) return null
  const prev = RETREAT_DAYS.find((d) => d.day === day.day - 1)
  const next = RETREAT_DAYS.find((d) => d.day === day.day + 1)
  const link = (d: RetreatDay, label: string, align: "left" | "right") => {
    const post = getPostBySlug(d.slug)
    return (
      <Link
        href={`/blog/${d.slug}`}
        style={{
          flex: "1 1 240px",
          display: "block",
          padding: "18px 22px",
          borderRadius: "12px",
          border: "1px solid #e8d9c5",
          background: "#ffffff",
          textDecoration: "none",
          textAlign: align,
        }}
      >
        <div style={eyebrow}>{label}</div>
        <div style={{ fontFamily: "'Lora', Georgia, serif", fontSize: "17px", lineHeight: 1.4, color: "#2c1a0e" }}>
          {post?.title ?? `Day ${d.day}`}
        </div>
      </Link>
    )
  }
  return (
    <nav aria-label="Retreat Journal days" style={{ marginTop: "56px" }}>
      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
        {prev && link(prev, `\u2190 Day ${prev.day}`, "left")}
        {next && link(next, `Day ${next.day} \u2192`, "right")}
        {!next && (
          <Link
            href="/journal"
            style={{
              flex: "1 1 240px",
              display: "block",
              padding: "18px 22px",
              borderRadius: "12px",
              border: "1px solid #e8d9c5",
              background: "#ffffff",
              textDecoration: "none",
              textAlign: "right",
            }}
          >
            <div style={eyebrow}>The whole journal</div>
            <div style={{ fontFamily: "'Lora', Georgia, serif", fontSize: "17px", lineHeight: 1.4, color: "#2c1a0e" }}>
              All 14 days, and what each treatment is
            </div>
          </Link>
        )}
      </div>
    </nav>
  )
}
