// Finds the photos embedded in a post's HTML content (<img src alt width height>
// inside a <figure>, with an optional <figcaption>), so the post page can list them
// in its Article schema and Open Graph tags, and the sitemap can list them as
// image entries for Google Images.

export type ContentImage = {
  url: string
  alt: string
  caption?: string
  width?: number
  height?: number
}

const SITE = "https://www.doshaflow.com"

const attr = (tag: string, name: string) => {
  const m = tag.match(new RegExp(`\\s${name}="([^"]*)"`))
  return m ? m[1] : undefined
}

const decode = (s: string) =>
  s.replace(/&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&")

const absolute = (src: string) => (src.startsWith("http") ? src : `${SITE}${src.startsWith("/") ? "" : "/"}${src}`)

export function getContentImages(html: string): ContentImage[] {
  const images: ContentImage[] = []
  const seen = new Set<string>()
  const figureOrImg = /<figure\b[\s\S]*?<\/figure>|<img\b[^>]*>/g
  for (const match of html.match(figureOrImg) ?? []) {
    const img = match.match(/<img\b[^>]*>/)?.[0]
    if (!img) continue
    const src = attr(img, "src")
    if (!src || src.startsWith("data:") || seen.has(src)) continue
    seen.add(src)
    const caption = match.match(/<figcaption[^>]*>([\s\S]*?)<\/figcaption>/)?.[1]
    const width = Number(attr(img, "width")) || undefined
    const height = Number(attr(img, "height")) || undefined
    images.push({
      url: absolute(src),
      alt: decode(attr(img, "alt") ?? ""),
      caption: caption ? decode(caption.replace(/<[^>]+>/g, "").trim()) : undefined,
      width,
      height,
    })
  }
  return images
}
