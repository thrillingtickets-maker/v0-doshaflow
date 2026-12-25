import { readFile } from "node:fs/promises"
import path from "node:path"
import { ImageResponse } from "next/og"
import { getPinPages, mainPhotoFor, photoPins, photoUrl, retreatPins, secondPins } from "@/lib/pinterest"

// 1000x1500 (2:3) pin images.
//   /pins/<slug>.png    main pin: a photo with the page title (used by the feeds)
//   /pins/<slug>-2.png  the older text-only second design, kept for pins already scheduled
//   /pins/<slug>-3.png  photo pin with a short headline, for pages in photoPins
//   /pins/retreat-pin-<name>.png  photo pin from Alex's own retreat photos (retreatPins)
// Stock photos come from Unsplash (see pinPhotos in lib/pinterest.ts) and are fetched at build time.
// Retreat photos are read from public/pins/photos at build time.
export const dynamic = "force-static"
export const dynamicParams = false

export function generateStaticParams() {
  return [
    ...getPinPages().map((p) => ({ file: `${p.slug}.png` })),
    ...Object.keys(secondPins).map((slug) => ({ file: `${slug}-2.png` })),
    ...Object.keys(photoPins).map((slug) => ({ file: `${slug}-3.png` })),
    ...Object.keys(retreatPins).map((id) => ({ file: `${id}.png` })),
  ]
}

const W = 1000
const H = 1500
const cream = "#f6f3ec"
const ink = "#2e2620"
const green = "#3f6545"

function titleSize(text: string) {
  return text.length <= 40 ? 108 : text.length <= 60 ? 96 : text.length <= 80 ? 84 : 72
}

function headlineSize(text: string, wide: boolean) {
  const n = text.length
  if (wide) return n <= 22 ? 124 : n <= 32 ? 108 : n <= 50 ? 92 : n <= 70 ? 78 : 66
  return n <= 22 ? 104 : n <= 32 ? 92 : n <= 50 ? 78 : n <= 70 ? 66 : 56
}

function Brand({ light }: { light: boolean }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 34, letterSpacing: 1, color: light ? cream : ink }}>
      <div style={{ width: 22, height: 22, borderRadius: 11, background: light ? cream : green }} />
      DoshaFlow
    </div>
  )
}

function Label({ text, onDark }: { text: string; onDark: boolean }) {
  return (
    <div style={{ display: "flex", alignSelf: "flex-start", fontSize: 28, letterSpacing: 4, textTransform: "uppercase", fontFamily: "sans-serif", color: onDark ? ink : cream, background: onDark ? cream : green, padding: "10px 22px", borderRadius: 40 }}>
      {text}
    </div>
  )
}

// src gives the photo's address for a width and height (an Unsplash address, or a data URL).
type PhotoSrc = (w: number, h: number) => string

function photoPin(headline: string, label: string, src: PhotoSrc, layout: 0 | 1 | 2) {
  if (layout === 1) {
    // Colour band on top, photo below.
    const band = 640
    return (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: green, fontFamily: "serif" }}>
        <div style={{ height: band, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "70px 70px 60px", color: cream }}>
          <Brand light />
          <div style={{ display: "flex", flexDirection: "column", gap: 30 }}>
            <Label text={label} onDark />
            <div style={{ fontSize: headlineSize(headline, false), lineHeight: 1.05 }}>{headline}</div>
          </div>
        </div>
        <img alt="" src={src(W, H - band)} width={W} height={H - band} style={{ objectFit: "cover" }} />
        <div style={{ position: "absolute", right: 40, bottom: 36, display: "flex", fontSize: 30, fontFamily: "sans-serif", color: ink, background: cream, padding: "10px 22px", borderRadius: 30 }}>doshaflow.com</div>
      </div>
    )
  }
  if (layout === 2) {
    // Photo with a cream card in the middle.
    return (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "serif" }}>
        <img alt="" src={src(W, H)} width={W} height={H} style={{ position: "absolute", top: 0, left: 0, objectFit: "cover" }} />
        <div style={{ width: 820, display: "flex", flexDirection: "column", alignItems: "center", gap: 34, background: cream, color: ink, padding: "64px 56px", borderRadius: 28, textAlign: "center" }}>
          <Brand light={false} />
          <div style={{ display: "flex", fontSize: headlineSize(headline, false), lineHeight: 1.05, textAlign: "center", justifyContent: "center" }}>{headline}</div>
          <div style={{ width: 120, height: 6, borderRadius: 3, background: green }} />
          <div style={{ display: "flex", fontSize: 30, fontFamily: "sans-serif", color: "#7a6a58" }}>{`${label} · doshaflow.com`}</div>
        </div>
      </div>
    )
  }
  // Text at the bottom over a dark fade.
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", fontFamily: "serif", color: "#ffffff" }}>
      <img alt="" src={src(W, H)} width={W} height={H} style={{ position: "absolute", top: 0, left: 0, objectFit: "cover" }} />
      <div style={{ position: "absolute", top: 0, left: 0, width: W, height: H, display: "flex", backgroundImage: "linear-gradient(to bottom, rgba(20,16,12,0.45) 0%, rgba(20,16,12,0) 22%, rgba(20,16,12,0) 42%, rgba(20,16,12,0.86) 100%)" }} />
      <div style={{ display: "flex", padding: "64px 70px 0" }}>
        <Brand light />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 30, padding: "0 70px 80px" }}>
        <Label text={label} onDark />
        <div style={{ fontSize: headlineSize(headline, true), lineHeight: 1.04 }}>{headline}</div>
        <div style={{ fontSize: 32, fontFamily: "sans-serif", color: "#ece6da" }}>doshaflow.com</div>
      </div>
    </div>
  )
}

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params
  const retreat = retreatPins[file.replace(/\.png$/, "")]
  if (retreat && file.endsWith(".png")) {
    const page = getPinPages().find((p) => p.slug === retreat.page)
    if (!page) return new Response("Not found", { status: 404 })
    const jpg = await readFile(path.join(process.cwd(), "public", "pins", "photos", `${retreat.photo}.jpg`))
    const dataUrl = `data:image/jpeg;base64,${jpg.toString("base64")}`
    return new ImageResponse(photoPin(retreat.headline, page.label, () => dataUrl, retreat.layout), { width: W, height: H })
  }
  const m = file.match(/^(.+?)(-[23])?\.png$/)
  const page = m ? getPinPages().find((p) => p.slug === m[1]) : undefined
  const kind = m?.[2] ?? ""
  if (!page || (kind === "-2" && !secondPins[page.slug]) || (kind === "-3" && !photoPins[page.slug])) {
    return new Response("Not found", { status: 404 })
  }

  if (kind === "-3") {
    const pin = photoPins[page.slug]
    return new ImageResponse(photoPin(pin.headline, page.label, (w, h) => photoUrl(pin.photo, w, h), pin.layout), { width: W, height: H })
  }
  if (kind === "") {
    const { photo, layout } = mainPhotoFor(page)
    return new ImageResponse(photoPin(page.title, page.label, (w, h) => photoUrl(photo, w, h), layout), { width: W, height: H })
  }

  // The older text-only second design.
  const title = secondPins[page.slug]
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "90px 80px", background: green, color: cream, fontFamily: "serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 26, height: 26, borderRadius: 13, background: cream }} />
          <div style={{ fontSize: 40, letterSpacing: 1 }}>DoshaFlow</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
          <div style={{ display: "flex", alignSelf: "flex-start", fontSize: 30, letterSpacing: 4, textTransform: "uppercase", color: green, background: cream, padding: "12px 24px", borderRadius: 40, fontFamily: "sans-serif" }}>{page.label}</div>
          <div style={{ fontSize: titleSize(title), lineHeight: 1.1 }}>{title}</div>
          <div style={{ width: 140, height: 6, borderRadius: 3, background: cream }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 32, color: "#d9e3d6", fontFamily: "sans-serif" }}>
          <div>Ayurveda for your type</div>
          <div>doshaflow.com</div>
        </div>
      </div>
    ),
    { width: W, height: H },
  )
}
