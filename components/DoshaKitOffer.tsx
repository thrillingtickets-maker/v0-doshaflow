import Link from "next/link"
import { KIT_PRICE } from "@/lib/kit"

type Dosha = "vata" | "pitta" | "kapha"

const COPY: Record<Dosha, { name: string; line: string }> = {
  vata: {
    name: "Vata",
    line: "warm, grounding meals for seven days, the shopping list to match, seven short movement sessions and a daily routine card",
  },
  pitta: {
    name: "Pitta",
    line: "cooling meals for seven days, the shopping list to match, seven movement sessions that don't overheat you and a daily routine card",
  },
  kapha: {
    name: "Kapha",
    line: "light, warming meals for seven days, the shopping list to match, seven movement sessions to get you going and a daily routine card",
  },
}

/** Which single dosha an article is about, from its slug. Null for mixed or general articles. */
export function doshaForSlug(slug: string): Dosha | null {
  const found = (["vata", "pitta", "kapha"] as Dosha[]).filter((d) => new RegExp(`(^|-)${d}(-|$)`).test(slug))
  return found.length === 1 ? found[0] : null
}

/** End-of-article offer of the Dosha Kit, worded for the dosha the article covers. */
export function DoshaKitOffer({ dosha }: { dosha: Dosha }) {
  const c = COPY[dosha]
  return (
    <aside
      aria-label={`The ${c.name} section of the Dosha Kit`}
      style={{
        margin: "48px 0",
        padding: "28px 32px",
        borderRadius: "14px",
        background: "#fbf9f5",
        border: "1px solid #e8d9c5",
        borderLeft: "3px solid #4a7c72",
      }}
    >
      <div
        style={{
          fontSize: "12px",
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: "#4a7c72",
          marginBottom: "10px",
          fontWeight: 600,
        }}
      >
        Put this into practice
      </div>
      <p
        style={{
          fontFamily: "'Lora', Georgia, serif",
          fontSize: "19px",
          lineHeight: 1.5,
          color: "#2c1a0e",
          margin: "0 0 12px 0",
          fontWeight: 500,
        }}
      >
        Want the week planned for you? The {c.name} section of the Dosha Kit has {c.line}.
      </p>
      <p style={{ fontSize: "15px", lineHeight: 1.6, color: "#5a4a3a", margin: "0 0 18px 0" }}>
        {KIT_PRICE}, one time. You get the PDFs for all three doshas right away, so the kit still fits if your quiz result changes.
      </p>
      <Link
        href="/kit"
        style={{
          display: "inline-flex",
          alignItems: "center",
          padding: "12px 22px",
          borderRadius: "999px",
          background: "#2c1a0e",
          color: "#fbf9f5",
          fontWeight: 600,
          fontSize: "15px",
          textDecoration: "none",
        }}
      >
        See what&apos;s in the {c.name} kit
      </Link>
    </aside>
  )
}
