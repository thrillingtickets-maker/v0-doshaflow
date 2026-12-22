import Link from "next/link"
import { quizHrefForArticle } from "@/lib/analytics"
import { KIT_PRICE } from "@/lib/kit"

const BODY_FONT = "var(--font-inter), 'Inter', system-ui, sans-serif"

// Article pages style `article div h2/p/a` globally (h2 underline, drop-cap
// first letter, italic p after h2). These resets keep the CTA's own styling;
// pseudo-elements can't be overridden inline.
const RESET_CSS = `
aside.quiz-cta h2.quiz-cta-heading::after { content: none; display: none; }
aside.quiz-cta p.quiz-cta-text::first-letter { font-size: inherit; font-weight: inherit; color: inherit; }
@media (max-width: 640px) {
  aside.quiz-cta { padding: 24px 20px !important; }
  aside.quiz-cta a.quiz-cta-button { display: flex !important; justify-content: center; width: 100%; box-sizing: border-box; }
}
`

/** End-of-article quiz call to action. Links carry `?source=<slug>` for funnel attribution. */
export function QuizCta({ sourceSlug }: { sourceSlug: string }) {
  return (
    <aside
      className="quiz-cta"
      aria-labelledby="quiz-cta-heading"
      style={{
        boxSizing: "border-box",
        width: "100%",
        margin: "56px 0",
        padding: "32px 36px",
        background: "#FBF9F5",
        border: "1px solid #e8d9c5",
        borderLeft: "3px solid #c49a6c",
        borderRadius: "4px",
      }}
    >
      <style>{RESET_CSS}</style>
      <h2
        id="quiz-cta-heading"
        className="quiz-cta-heading"
        style={{
          fontFamily: "'Lora', Georgia, serif",
          fontSize: "24px",
          fontWeight: 600,
          lineHeight: 1.3,
          letterSpacing: "-0.3px",
          color: "#2c1a0e",
          margin: "0 0 12px 0",
          padding: 0,
          textWrap: "balance",
        }}
      >
        Not sure which of this applies to you?
      </h2>
      <p
        className="quiz-cta-text"
        style={{
          fontFamily: BODY_FONT,
          fontSize: "16px",
          fontStyle: "normal",
          fontWeight: 400,
          lineHeight: 1.6,
          color: "#3a3a3a",
          margin: "0 0 24px 0",
          padding: 0,
          border: "none",
          textWrap: "pretty",
        }}
      >
        Take the free dosha quiz. It takes a few minutes, shows your result instantly, and tells you what to focus on
        first.
      </p>
      <Link
        href={quizHrefForArticle(sourceSlug)}
        className="quiz-cta-button"
        style={{
          display: "inline-block",
          padding: "14px 28px",
          background: "#2c1a0e",
          color: "#FBF9F5",
          borderRadius: "4px",
          fontFamily: BODY_FONT,
          fontSize: "15px",
          fontWeight: 600,
          lineHeight: 1.2,
          textDecoration: "none",
        }}
      >
        Take the quiz
      </Link>
      <p
        className="quiz-cta-text"
        style={{
          fontFamily: BODY_FONT,
          fontSize: "14px",
          fontStyle: "normal",
          lineHeight: 1.6,
          color: "#5a4a3a",
          margin: "20px 0 0 0",
          padding: 0,
          border: "none",
        }}
      >
        Already know your type?{" "}
        <Link href="/kit" style={{ color: "#8a5a2b", fontWeight: 600 }}>
          See the 7-day Dosha Kit
        </Link>
        : meal guide, shopping list, routine card and movement sessions for {KIT_PRICE}.
      </p>
    </aside>
  )
}
