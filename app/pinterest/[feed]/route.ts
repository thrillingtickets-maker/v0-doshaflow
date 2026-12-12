import { boards, FEED_LIMIT, getPinPages, pinImageUrl, SITE } from "@/lib/pinterest"

// One RSS 2.0 feed per Pinterest board, read by Pinterest's auto-publish.
// Each item carries one 1000x1500 image in <media:content>. Separate from
// /feed.xml, which stays the site's general RSS feed.
export const dynamic = "force-static"
export const dynamicParams = false

export function generateStaticParams() {
  return boards.map((b) => ({ feed: `${b.slug}.xml` }))
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;")

export async function GET(_req: Request, { params }: { params: Promise<{ feed: string }> }) {
  const { feed } = await params
  const board = boards.find((b) => `${b.slug}.xml` === feed)
  if (!board) return new Response("Not found", { status: 404 })
  const pages = getPinPages()
    .filter((p) => p.board === board.slug)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, FEED_LIMIT)
  const self = `${SITE}/pinterest/${board.slug}.xml`
  const items = pages
    .map((p) => {
      const url = `${SITE}${p.path}`
      return `    <item>
      <title>${esc(p.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(p.date + "T12:00:00Z").toUTCString()}</pubDate>
      <description>${esc(p.description)}</description>
      <media:content url="${pinImageUrl(p.slug)}" medium="image" type="image/png" width="1000" height="1500" />
    </item>`
    })
    .join("\n")
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(`DoshaFlow: ${board.name}`)}</title>
    <link>${SITE}</link>
    <description>Ayurvedic guides from DoshaFlow.</description>
    <language>en-us</language>
    <atom:link href="${self}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } })
}
