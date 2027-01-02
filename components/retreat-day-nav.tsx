import { RetreatNavLink } from "@/components/retreat-nav-link"
import { getRetreatNeighbours, shortDayTitle, retreatDayNumber } from "@/lib/retreat-journal"

export function RetreatDayNav({ slug }: { slug: string }) {
  const n = getRetreatNeighbours(slug)
  if (!n) return null
  const { prev, next, day, total } = n

  return (
    <nav
      aria-label="Retreat journal days"
      style={{ margin: "56px 0 8px", padding: "24px", borderRadius: "14px", background: "#f7efe3", border: "1px solid #e8d9c5" }}
    >
      <p style={{ fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: "#b5763a", margin: "0 0 14px" }}>
        Retreat Journal · Day {day} of {total}
      </p>
      <div style={{ display: "grid", gap: "12px" }}>
        {next && (
          <RetreatNavLink
            href={`/blog/${next.slug}`}
            direction="next"
            fromSlug={slug}
            style={{ display: "block", padding: "16px 18px", borderRadius: "10px", background: "#2c1a0e", color: "#fdf8f1", textDecoration: "none" }}
          >
            <span style={{ display: "block", fontSize: "12px", opacity: 0.75, marginBottom: "4px" }}>
              Next: Day {retreatDayNumber(next.slug)} →
            </span>
            <span style={{ fontFamily: "'Lora', Georgia, serif", fontSize: "17px", lineHeight: 1.35 }}>{shortDayTitle(next.title)}</span>
          </RetreatNavLink>
        )}
        {prev && (
          <RetreatNavLink
            href={`/blog/${prev.slug}`}
            direction="prev"
            fromSlug={slug}
            style={{ display: "block", padding: "12px 18px", borderRadius: "10px", border: "1px solid #d8c3a6", color: "#2c1a0e", textDecoration: "none", fontSize: "15px" }}
          >
            ← Day {retreatDayNumber(prev.slug)}: {shortDayTitle(prev.title)}
          </RetreatNavLink>
        )}
        <RetreatNavLink href="/journal" direction="all" fromSlug={slug} style={{ fontSize: "14px", color: "#8a5a23", textDecoration: "underline", textUnderlineOffset: "3px" }}>
          See all {total} days
        </RetreatNavLink>
      </div>
    </nav>
  )
}
