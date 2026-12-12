import { ImageResponse } from "next/og"
import { getPinPages, secondPins } from "@/lib/pinterest"

// 1000x1500 (2:3) pin images. /pins/<slug>.png is the main design with the page
// title; /pins/<slug>-2.png is a second design for pages in secondPins.
export const dynamic = "force-static"
export const dynamicParams = false

export function generateStaticParams() {
  return [
    ...getPinPages().map((p) => ({ file: `${p.slug}.png` })),
    ...Object.keys(secondPins).map((slug) => ({ file: `${slug}-2.png` })),
  ]
}

function titleSize(text: string) {
  return text.length <= 40 ? 108 : text.length <= 60 ? 96 : text.length <= 80 ? 84 : 72
}

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params
  const m = file.match(/^(.+?)(-2)?\.png$/)
  const page = m ? getPinPages().find((p) => p.slug === m[1]) : undefined
  const second = Boolean(m?.[2])
  if (!page || (second && !secondPins[page.slug])) return new Response("Not found", { status: 404 })

  const cream = "#f6f3ec"
  const ink = "#2e2620"
  const green = "#3f6545"
  const title = second ? secondPins[page.slug] : page.title
  const bg = second ? green : cream
  const fg = second ? cream : ink
  const muted = second ? "#d9e3d6" : "#7a6a58"

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "90px 80px", background: bg, color: fg, fontFamily: "serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 26, height: 26, borderRadius: 13, background: second ? cream : green }} />
          <div style={{ fontSize: 40, letterSpacing: 1 }}>DoshaFlow</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
          <div style={{ display: "flex", alignSelf: "flex-start", fontSize: 30, letterSpacing: 4, textTransform: "uppercase", color: second ? green : cream, background: second ? cream : green, padding: "12px 24px", borderRadius: 40, fontFamily: "sans-serif" }}>{page.label}</div>
          <div style={{ fontSize: titleSize(title), lineHeight: 1.1 }}>{title}</div>
          <div style={{ width: 140, height: 6, borderRadius: 3, background: second ? cream : green }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 32, color: muted, fontFamily: "sans-serif" }}>
          <div>Ayurveda for your type</div>
          <div>doshaflow.com</div>
        </div>
      </div>
    ),
    { width: 1000, height: 1500 },
  )
}
