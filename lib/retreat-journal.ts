import { getAllPosts, type Post } from "@/lib/posts"

// The retreat journal in story order: Day 1 to Day 14. Paid and social visitors
// usually land on one day, so each day links to the one before and after it.
export function retreatDayNumber(slug: string): number | null {
  const m = slug.match(/^retreat-day-(\d+)$/)
  return m ? parseInt(m[1], 10) : null
}

export function getRetreatDays(): Post[] {
  return getAllPosts()
    .filter((p) => p.category === "Retreat Journal" && retreatDayNumber(p.slug) !== null)
    .sort((a, b) => (retreatDayNumber(a.slug) ?? 0) - (retreatDayNumber(b.slug) ?? 0))
}

export function getRetreatNeighbours(slug: string): { prev?: Post; next?: Post; day: number; total: number } | null {
  const day = retreatDayNumber(slug)
  if (day === null) return null
  const days = getRetreatDays()
  const i = days.findIndex((p) => p.slug === slug)
  if (i < 0) return null
  return { prev: days[i - 1], next: days[i + 1], day, total: days.length }
}

// First retreat photo in a post's HTML, for journal cards.
export function firstRetreatImage(content: string): { src: string; alt: string } | null {
  const m = content.match(/<img[^>]*src="(\/images\/retreat\/[^"]+)"[^>]*>/)
  if (!m) return null
  const alt = m[0].match(/alt="([^"]*)"/)?.[1] ?? ""
  return { src: m[1], alt }
}

// "Day 8: The Guillotine Sauna, ..." -> "The Guillotine Sauna, ..."
export function shortDayTitle(title: string): string {
  return title.replace(/^Day\s+\d+:\s*/, "")
}
