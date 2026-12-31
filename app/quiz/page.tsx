"use client"

import { useEffect, useRef, useState } from "react"
import { trackEvent, trackConversion, getAttribution, sanitizeSourceSlug } from "@/lib/analytics"
import { DOSHA_NAMES, DOSHA_PATTERN, DOSHA_PLAN, type DoshaKey } from "@/lib/dosha-plan"
import { classifyDoshaResult } from "@/lib/dosha-result"
import { questions, results } from "@/lib/dosha-quiz-data"
import { seasonFor } from "@/lib/seasonal-guide"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

function getResult(v: number, p: number, k: number) {
  const total = v + p + k
  const vPct = Math.round((v / total) * 100)
  const pPct = Math.round((p / total) * 100)
  const kPct = Math.round((k / total) * 100)
  const type: string = classifyDoshaResult(vPct, pPct, kPct)

  return { type, vPct, pPct, kPct, result: results[type] }
}

// One line under the free kit offer, matched to the quiz result. Every kit has
// all three guides, so dual and tridoshic results are told which to start with.
function freeKitLine(type: string): string {
  const names: Record<string, string> = { V: "Vata", P: "Pitta", K: "Kapha" }
  if (type === "T") {
    return "It has all three guides, so you can follow whichever dosha needs the most attention this season."
  }
  if (type.length === 2) {
    return `Start with the ${names[type[0]]} and ${names[type[1]]} guides, then use the notes on combining your types.`
  }
  return `A 7-day meal guide, shopping list, daily routine and movement sessions written for ${names[type] ?? "your type"}.`
}

export default function QuizPage() {
  const [showIntro, setShowIntro] = useState(true)
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<{ dosha: string }[]>([])
  const [selected, setSelected] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [planSent, setPlanSent] = useState(false)
  const [activeForm, setActiveForm] = useState<"top" | "bottom">("top")
  // The full plan shows after the visitor either leaves an email or taps
  // "Skip". Their type and percentages always show straight away.
  const [revealed, setRevealed] = useState(false)
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)
  const [emailError, setEmailError] = useState("")
  const startTimeRef = useRef<number | null>(null)
  const emailCtaRef = useRef<HTMLDivElement | null>(null)
  const quizBoxRef = useRef<HTMLDivElement | null>(null)
  const pageViewTrackedRef = useRef(false)

  useEffect(() => {
    if (pageViewTrackedRef.current) return
    pageViewTrackedRef.current = true
    trackEvent("quiz_page_view", getAttribution())
  }, [])

  useEffect(() => {
    if (!showResult || submitted) return
    const node = emailCtaRef.current
    if (!node) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          trackEvent("email_capture_view", { ...getAttribution(), dosha_result: type })
          observer.disconnect()
        }
      },
      { threshold: 0.5 },
    )
    observer.observe(node)
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showResult])

  function handleStart() {
    startTimeRef.current = Date.now()
    trackEvent("quiz_start", getAttribution())
    setShowIntro(false)
  }

  // On phones the intro text pushes the quiz's own Start button more than a
  // screen down, so this button starts the quiz and scrolls to question 1.
  function handleQuickStart() {
    handleStart()
    window.requestAnimationFrame(() => {
      quizBoxRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
    })
  }

  const progress = Math.round((current / questions.length) * 100)
  const q = questions[current]

  function handleSelect(idx: number) {
    if (selected !== null) return // Prevent double-click during delay
    setSelected(idx)
    
    setTimeout(() => {
      const newAnswers = [...answers, { dosha: q.answers[idx].dosha }]
      setAnswers(newAnswers)
      setSelected(null)
      trackEvent("quiz_question_progress", {
        question_number: current + 1,
        total_questions: questions.length,
        source_article: getAttribution().source_article,
      })
      if (current + 1 >= questions.length) {
        setShowResult(true)
        const finalCounts = newAnswers.reduce(
          (acc, a) => { acc[a.dosha] = (acc[a.dosha] || 0) + 1; return acc },
          {} as Record<string, number>
        )
        const finalResult = getResult(finalCounts.V || 0, finalCounts.P || 0, finalCounts.K || 0)
        const completion = {
          ...getAttribution(),
          dosha_result: finalResult.type,
          quiz_completion_time: startTimeRef.current
            ? Math.round((Date.now() - startTimeRef.current) / 1000)
            : undefined,
        }
        trackEvent("quiz_complete", completion)
        trackEvent("quiz_result_view", completion)
        fetch("/api/quiz-complete", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            result: finalResult.result.title,
            email: email || undefined,
            source: sanitizeSourceSlug(new URLSearchParams(window.location.search).get("source")),
            timestamp: new Date(),
          }),
        }).catch(() => {})
      } else {
        setCurrent(current + 1)
      }
    }, 600)
  }

  const counts = answers.reduce(
    (acc, a) => { acc[a.dosha] = (acc[a.dosha] || 0) + 1; return acc },
    {} as Record<string, number>
  )
  const { type, vPct, pPct, kPct, result } = showResult
    ? getResult(counts.V || 0, counts.P || 0, counts.K || 0)
    : { type: "", vPct: 0, pPct: 0, kPct: 0, result: results.V }

  async function handleSubmit(event: React.FormEvent | undefined, placement: "top" | "bottom") {
    event?.preventDefault()
    if (loading || submitted) return
    setActiveForm(placement)
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setEmailError("Please enter a valid email address.")
      return
    }
    setEmailError("")
    setLoading(true)
    const attribution = getAttribution()
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          result_type: type,
          primary_dosha: DOSHA_NAMES[dominant],
          secondary_dosha: DOSHA_NAMES[secondary],
          vata_percentage: vPct,
          pitta_percentage: pPct,
          kapha_percentage: kPct,
          source_article: attribution.source_article,
          utm_source: attribution.utm_source,
          utm_medium: attribution.utm_medium,
          utm_campaign: attribution.utm_campaign,
        }),
      })
      const data = await res.json().catch(() => null)
      if (!res.ok) {
        setEmailError(typeof data?.error === "string" ? data.error : "Something went wrong. Please try again.")
        return
      }
      trackEvent("email_capture_submit", {
        ...attribution,
        dosha_result: type,
        personalized: data?.personalized === true,
        saved: data?.saved !== false,
        plan_sent: data?.planSent === true,
        placement,
      })
      trackConversion("signup_quiz_plan")
      setPlanSent(data?.planSent === true)
      setSubmitted(true)
      setRevealed(true)
    } catch {
      setEmailError("Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const ranked = (
    [
      { key: "V" as DoshaKey, pct: vPct },
      { key: "P" as DoshaKey, pct: pPct },
      { key: "K" as DoshaKey, pct: kPct },
    ]
  ).sort((a, b) => b.pct - a.pct)
  const dominant = ranked[0].key
  const secondary = ranked[1].key
  const plan = DOSHA_PLAN[dominant]

  const seasonLabel = seasonFor(new Date())

  // One email field, shown under the result and again after the full plan.
  // Both share the same state, so either one completes the signup.
  function emailForm(placement: "top" | "bottom") {
    const inputId = `quiz-email-${placement}`
    const errorId = `${inputId}-error`
    return (
      <>
        {!submitted ? (
          <form className="email-row" onSubmit={(event) => handleSubmit(event, placement)} noValidate>
            <label htmlFor={inputId} className="sr-only">Email address</label>
            <input
              id={inputId}
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              className="email-input"
              placeholder="Your email address"
              value={email}
              onChange={e => setEmail(e.target.value)}
              aria-invalid={emailError && activeForm === placement ? true : undefined}
              aria-describedby={emailError && activeForm === placement ? errorId : undefined}
            />
            <button type="submit" className="kit-btn" style={{ color: placement === "top" ? result.kitColor : "#ffffff", background: placement === "top" ? "#ffffff" : result.kitColor }} disabled={loading}>
              {loading ? "Sending..." : "Email me my result"}
            </button>
          </form>
        ) : (
          <div className="success-note" role="status">
            {planSent
              ? `Sent. Your ${result.title} result and plan are on their way to your inbox.`
              : "You're on the list. Check your inbox."}
          </div>
        )}
        {emailError && activeForm === placement && <p id={errorId} className="email-error" role="alert">{emailError}</p>}
        <p className="privacy-note">No spam. You&apos;ll also get the occasional DoshaFlow newsletter. Unsubscribe anytime.</p>
      </>
    )
  }

  return (
    <>
      <Navigation />
      <style>{`
        .quiz-page { min-height: 100vh; scroll-margin-top: 76px; background-color: #1a3328; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Georgia, serif; color: #2c2218; }
        .quiz-container { max-width: 560px; margin: 0 auto; padding: 2rem 1.5rem 4rem; }
        .quiz-header { text-align: center; padding: 2.5rem 0 2rem; }
        .quiz-tag { display: inline-block; background: rgba(200,132,58,0.12); color: #b5732a; font-size: 0.75rem; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; padding: 0.35rem 1rem; border-radius: 2rem; margin-bottom: 1rem; }
        .quiz-header h1 { font-size: clamp(1.6rem, 4vw, 2.2rem); font-weight: 800; color: #3d2e1e; letter-spacing: -0.5px; margin-bottom: 0.5rem; }
        .quiz-header p { color: #7a6a58; font-size: 0.95rem; }
        .progress-bar-wrap { background: rgba(224,216,204,0.6); border-radius: 2rem; height: 8px; margin-bottom: 0.5rem; overflow: hidden; box-shadow: inset 0 1px 2px rgba(0,0,0,0.05); }
        .progress-bar-fill { height: 100%; background: #c49a6c; border-radius: 2rem; transition: width 0.3s ease; }
        .progress-label { font-size: 0.75rem; color: #7a6a58; margin-bottom: 2.5rem; display: flex; justify-content: space-between; }
        .question-text { font-size: 22px; font-weight: 700; color: #3d2e1e; line-height: 1.4; margin-bottom: 2rem; letter-spacing: -0.3px; }
        .next-btn { width: 100%; padding: 0.9rem; border-radius: 2rem; border: none; font-size: 0.95rem; font-weight: 700; cursor: pointer; margin-top: 0.5rem; transition: all 0.2s; font-family: inherit; }
        .next-btn:enabled { background: #c8843a; color: white; }
        .next-btn:enabled:hover { background: #b5732a; transform: translateY(-1px); }
        .next-btn:disabled { background: #e0d8cc; color: #a89880; cursor: not-allowed; }

        /* RESULTS */
        .result-header { text-align: center; padding: 2rem 0 1.5rem; }
        .result-tag { display: inline-block; font-size: 0.75rem; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: white; padding: 0.35rem 1rem; border-radius: 2rem; margin-bottom: 1rem; }
        .result-title { font-size: clamp(2rem, 6vw, 3rem); font-weight: 900; color: #3d2e1e; letter-spacing: -1px; margin-bottom: 0.25rem; }
        .result-subtitle { font-size: 1rem; color: #7a6a58; margin-bottom: 1.5rem; }
        .dosha-bars { background: white; border: 1px solid #e0d8cc; border-radius: 1.25rem; padding: 1.5rem; margin-bottom: 1.5rem; }
        .dosha-bars h3 { font-size: 0.75rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #7a6a58; margin-bottom: 1.25rem; }
        .dosha-bar-row { margin-bottom: 0.875rem; }
        .dosha-bar-row:last-child { margin-bottom: 0; }
        .dosha-bar-label { display: flex; justify-content: space-between; font-size: 0.85rem; font-weight: 600; color: #3d2e1e; margin-bottom: 0.3rem; }
        .dosha-bar-pct { color: #7a6a58; font-weight: 400; }
        .dosha-bar-track { background: #f5f0e8; border-radius: 2rem; height: 10px; overflow: hidden; }
        .dosha-bar-fill { height: 100%; border-radius: 2rem; transition: width 0.8s ease; }
        .result-description { font-size: 1rem; line-height: 1.8; color: #2c2218; margin-bottom: 1.5rem; }
        .result-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.5rem; }
        .result-card { background: white; border: 1px solid #e0d8cc; border-radius: 1rem; padding: 1.25rem; }
        .result-card-text { font-size: 0.88rem; line-height: 1.6; color: #5a4a3a; margin: 0; }
        .result-card-highlight { border-color: #b5763a; background: #fbf5ec; }
        .result-card ol { padding-left: 1.1rem; margin: 0; font-size: 0.88rem; line-height: 1.6; color: #5a4a3a; }
        .result-card ol li { margin-bottom: 0.35rem; }
        .result-disclaimer { font-size: 0.85rem; line-height: 1.6; color: #7a6a58; text-align: center; margin: 0 0 1.5rem; }
        .email-error { font-size: 0.85rem; margin-top: 0.75rem; font-weight: 600; }
        .result-card h4 { font-size: 0.72rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #7a5c3e; margin-bottom: 0.75rem; }
        .result-card ul { list-style: none; padding: 0; margin: 0; }
        .result-card ul li { font-size: 0.83rem; color: #2c2218; padding: 0.2rem 0; border-bottom: 1px solid #f5f0e8; line-height: 1.4; }
        .result-card ul li:last-child { border-bottom: none; }
        .result-card ul li::before { content: "· "; color: #c8843a; font-weight: 700; }
        .kit-cta { border-radius: 1.25rem; padding: 2rem; text-align: center; color: white; margin-bottom: 1rem; }
        .kit-cta h3 { font-size: 1.3rem; font-weight: 800; margin-bottom: 0.5rem; }
        .kit-cta-eyebrow { display: inline-block; background: rgba(255,255,255,0.2); font-size: 0.7rem; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; padding: 0.25rem 0.8rem; border-radius: 2rem; margin-bottom: 0.75rem; }
        .kit-cta p { opacity: 0.88; font-size: 0.9rem; margin-bottom: 1.25rem; }
        .email-row { display: flex; gap: 0.5rem; max-width: 400px; margin: 0 auto; flex-wrap: wrap; justify-content: center; }
        .email-input { flex: 1; min-width: 200px; padding: 0.7rem 1rem; border-radius: 2rem; border: none; font-size: 0.9rem; outline: none; background: white; color: #2c2218; font-family: inherit; }
        .kit-offer { background: white; border: 2px solid #b5763a; border-radius: 1.25rem; padding: 1.75rem; text-align: center; margin-bottom: 1rem; }
        .kit-offer-eyebrow { font-size: 0.72rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #7a5c3e; margin-bottom: 0.5rem; }
        .kit-offer h3 { font-size: 1.3rem; font-weight: 800; color: #3d2e1e; margin-bottom: 0.5rem; }
        .kit-offer p { font-size: 0.9rem; line-height: 1.6; color: #5a4a3a; margin: 0 auto 1.25rem; max-width: 460px; }
        .kit-offer-btn { display: inline-block; color: white; font-weight: 700; font-size: 0.95rem; padding: 0.8rem 1.5rem; border-radius: 2rem; text-decoration: none; }
        .kit-offer-btn:hover { opacity: 0.9; }
        .kit-offer-note { font-size: 0.78rem; color: #7a6a58; margin: 0.75rem 0 0; }
        .kit-btn { background: white; font-weight: 700; font-size: 0.88rem; padding: 0.7rem 1.25rem; border-radius: 2rem; border: none; cursor: pointer; white-space: nowrap; font-family: inherit; }
        .privacy-note { font-size: 0.75rem; opacity: 0.8; margin-top: 0.75rem; }
        .success-note { font-size: 1rem; font-weight: 600; padding: 0.5rem; }
        .retake-btn { display: block; text-align: center; color: #7a5c3e; font-size: 0.85rem; font-weight: 600; background: none; border: none; cursor: pointer; text-decoration: underline; margin: 1rem auto 0; font-family: inherit; }
        .share-btn { display: flex; align-items: center; justify-content: center; width: 100%; padding: 0.875rem 1.5rem; border-radius: 2rem; border: 2px solid #c8843a; background: transparent; color: #c8843a; font-size: 0.95rem; font-weight: 700; cursor: pointer; transition: all 0.2s; font-family: inherit; margin-top: 1.5rem; }
        .share-btn:hover { background: #fdf3e8; }
        .share-row { display: flex; gap: 0.75rem; margin-top: 1.5rem; justify-content: center; flex-wrap: wrap; }
        .share-row button { display: flex; align-items: center; gap: 0.5rem; padding: 0.6rem 1rem; border-radius: 2rem; border: 2px solid #c8843a; background: transparent; color: #c8843a; font-size: 0.85rem; font-weight: 600; cursor: pointer; transition: all 0.2s; font-family: inherit; }
        .share-row button:hover { background: #fdf3e8; }
        .share-row button svg { width: 16px; height: 16px; }
        .intro-wrap { display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 80vh; text-align: center; padding: 2rem 0; }
        .intro-logo { font-size: 1.8rem; font-weight: 900; color: #ffffff; margin-bottom: 1.5rem; letter-spacing: -1px; }
        .intro-logo span { color: #c49a6c; }
        .dosha-icons { display: flex; gap: 2rem; margin-bottom: 2rem; justify-content: center; text-align: center; }
        .dosha-icon { display: flex; flex-direction: column; align-items: center; gap: 0.5rem; }
        .dosha-icon-symbol { width: 56px; height: 56px; border-radius: 50%; display: flex; align-items: center; justify-content: center; }
        .dosha-icon-symbol.vata { background: rgba(90,143,163,0.15); color: #5a8fa3; }
        .dosha-icon-symbol.pitta { background: rgba(184,92,58,0.15); color: #b85c3a; }
        .dosha-icon-symbol.kapha { background: rgba(74,103,65,0.15); color: #4a6741; }
        .dosha-icon-label { font-size: 0.7rem; font-weight: 600; letter-spacing: 0.05em; text-transform: uppercase; color: #7a6a58; }
        .intro-title { font-size: clamp(2rem, 5.5vw, 2.8rem); font-weight: 800; color: #3d2e1e; margin-bottom: 1rem; letter-spacing: -0.5px; line-height: 1.15; }
        .intro-desc { font-size: 1.05rem; color: #7a6a58; line-height: 1.7; max-width: 500px; margin: 0 auto 2.5rem; }
        .quick-start { display: flex; flex-direction: column; align-items: flex-start; gap: 0.5rem; margin: 1.25rem 0 1.5rem; }
        .quick-start-btn { background: linear-gradient(135deg, #c8843a 0%, #b5732a 100%); color: white; font-size: 1.05rem; font-weight: 800; padding: 0.95rem 2rem; border-radius: 2rem; border: none; cursor: pointer; font-family: inherit; box-shadow: 0 4px 16px rgba(200,132,58,0.35); }
        .quick-start-btn:hover { opacity: 0.92; }
        .quick-start-note { font-size: 0.85rem; color: #7a6a58; font-weight: 600; }
        .email-gate { margin-bottom: 0.75rem; }
        .email-gate h3 { font-size: 1.45rem; line-height: 1.25; }
        .skip-btn { display: block; margin: 0 auto 2rem; background: none; border: none; color: #5a4a3a; font-size: 0.95rem; font-weight: 600; text-decoration: underline; text-underline-offset: 3px; cursor: pointer; font-family: inherit; padding: 0.75rem 1rem; }
        .sent-banner { background: white; border: 2px solid; border-radius: 1rem; padding: 0.9rem 1.1rem; font-size: 0.95rem; font-weight: 600; color: #3d2e1e; text-align: center; margin-bottom: 1.25rem; }
        .email-save { background: white; border: 2px solid; border-radius: 1.25rem; padding: 1.5rem; text-align: center; margin-bottom: 1.5rem; }
        .email-save h3 { font-size: 1.15rem; font-weight: 800; color: #3d2e1e; margin-bottom: 0.4rem; }
        .email-save p { font-size: 0.9rem; line-height: 1.6; color: #5a4a3a; margin: 0 auto 1rem; max-width: 440px; }
        .email-save .email-input { border: 1.5px solid #d4b896; }
        .email-save .privacy-note { color: #7a6a58; margin: 0.75rem auto 0; }
        .email-save .email-error { color: #a33a1f; }
        .kit-mini { display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap; background: #fbf7f0; border: 1px solid #e6d6bf; border-radius: 1rem; padding: 1rem 1.25rem; margin-bottom: 1.5rem; }
        .kit-mini p { margin: 0; font-size: 0.9rem; line-height: 1.5; color: #3d2e1e; flex: 1 1 240px; }
        .kit-mini a { display: inline-block; color: white; font-weight: 700; font-size: 0.88rem; padding: 0.65rem 1.25rem; border-radius: 2rem; text-decoration: none; white-space: nowrap; }
        @media (max-width: 600px) { .quick-start { align-items: stretch; } .quick-start-btn { width: 100%; } .kit-mini a { width: 100%; text-align: center; } }
        .start-btn { background: linear-gradient(135deg, #c8843a 0%, #b5732a 100%); color: white; font-size: 1.25rem; font-weight: 800; padding: 1.3rem 3rem; border-radius: 2rem; border: none; cursor: pointer; transition: all 0.25s; font-family: inherit; letter-spacing: 0.2px; box-shadow: 0 6px 24px rgba(200,132,58,0.38); }
        .start-btn:hover { background: linear-gradient(135deg, #b5732a 0%, #a5621a 100%); transform: translateY(-2px); box-shadow: 0 10px 32px rgba(200,132,58,0.5); }
        @media (max-width: 600px) {
          .result-grid { grid-template-columns: 1fr; }
          .quiz-container { padding: 1.5rem 1.25rem 3rem; }
          .dosha-icons { gap: 1.25rem; }
          .dosha-icon-symbol { width: 48px; height: 48px; }
          .kit-cta { padding: 1.5rem 1.25rem; }
          .email-row { flex-direction: column; align-items: stretch; }
          .email-input { min-width: 0; width: 100%; font-size: 16px; padding: 0.85rem 1rem; }
          .kit-btn { width: 100%; padding: 0.85rem 1.25rem; font-size: 1rem; }
        }

        /* SEO / EDUCATIONAL CONTENT */
        .quiz-content { background: #f5f0e8; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Georgia, serif; color: #2c2218; }
        .quiz-content-inner { max-width: 720px; margin: 0 auto; padding: 4rem 1.5rem; }
        .quiz-content-top .quiz-content-inner { padding-top: 8rem; }
        .quiz-content h2 { font-size: clamp(1.5rem, 3.5vw, 2rem); font-weight: 800; color: #3d2e1e; letter-spacing: -0.5px; line-height: 1.25; margin: 0 0 1.25rem; }
        .quiz-content-below h2 { margin-top: 3rem; }
        .quiz-content-below h2:first-child { margin-top: 0; }
        .quiz-content p { font-size: 1.05rem; line-height: 1.75; color: #55483a; margin: 0 0 1.25rem; }
        .quiz-content p:last-child { margin-bottom: 0; }
        .quiz-content p strong { color: #3d2e1e; font-weight: 700; }
        .quiz-content a { color: #8a4f1c; text-decoration: underline; text-underline-offset: 2px; }
        .quiz-content ul { font-size: 1.05rem; line-height: 1.75; color: #55483a; margin: 0 0 1.25rem; padding-left: 1.25rem; }
        .quiz-content li { margin-bottom: 0.4rem; }
        .quiz-faq-item { margin-bottom: 1.75rem; }
        .quiz-faq-item:last-child { margin-bottom: 0; }
        .quiz-faq-item h3 { font-size: 1.1rem; font-weight: 700; color: #3d2e1e; margin: 0 0 0.5rem; letter-spacing: -0.2px; }
        .quiz-faq-item p { margin: 0; }
      `}</style>

      <section className="quiz-content quiz-content-top">
        <div className="quiz-content-inner">
          <h1>Free Dosha Quiz: Discover Your Ayurvedic Body Type — Vata, Pitta, or Kapha</h1>
          {showIntro && (
            <div className="quick-start">
              <button type="button" className="quick-start-btn" onClick={handleQuickStart}>
                Start the free quiz →
              </button>
              <span className="quick-start-note">25 questions, about 3 minutes. No email needed.</span>
            </div>
          )}
          <p>
            Take this free dosha quiz to discover your Ayurvedic body type in about 3 minutes.
            Your dosha is your Ayurvedic body type — the combination of physical, mental, and
            emotional tendencies that shapes how you digest food, handle stress, sleep, and
            recover. There are three doshas: Vata (air and space), Pitta (fire and water), and
            Kapha (earth and water). Most people are a combination, with one dominant.
          </p>
          <p>
            If you have ever wondered &ldquo;what is my dosha?&rdquo;, this free dosha test asks
            about your digestion, sleep, energy patterns, stress response, and physical build to
            identify your primary dosha — and what it means for your diet, daily routine, and
            recovery. Answer for how you have been for most of your life, not just this week. No
            sign-up and no email required to start. Think of it as a simple Ayurveda test you can
            take at home: 25 questions across seven areas, with your Vata, Pitta, and Kapha scores
            shown the moment you finish.
          </p>
        </div>
      </section>

      <div className="quiz-page" ref={quizBoxRef} style={showResult ? { backgroundColor: 'transparent' } : undefined}>
        <div className="quiz-container">
          {showIntro ? (
            <div style={{ minHeight: "100vh", width: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "24px", paddingTop: "40px", backgroundColor: "#1a3328" }}>
              <div style={{ textAlign: "center", marginBottom: "24px" }}>
                <span style={{ fontWeight: "bold", fontSize: "24px", color: "#ffffff" }}>DoshaFlow</span>
              </div>
              <div style={{
                backgroundColor: "#ffffff",
                borderRadius: "20px",
                padding: "40px",
                boxShadow: "0 4px 24px rgba(0,0,0,0.15)",
                maxWidth: "780px",
                width: "100%",
                margin: "0 auto",
                textAlign: "center"
              }}>
                <div className="dosha-icons" style={{ display: "flex", justifyContent: "center", gap: "32px" }}>
                  <div className="dosha-icon">
                    <div className="dosha-icon-symbol vata">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2" /><path d="M9.6 4.6A2 2 0 1 1 11 8H2" /><path d="M12.6 19.4A2 2 0 1 0 14 16H2" />
                      </svg>
                    </div>
                    <span className="dosha-icon-label">Vata</span>
                  </div>
                  <div className="dosha-icon">
                    <div className="dosha-icon-symbol pitta">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
                      </svg>
                    </div>
                    <span className="dosha-icon-label">Pitta</span>
                  </div>
                  <div className="dosha-icon">
                    <div className="dosha-icon-symbol kapha">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" /><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                      </svg>
                    </div>
                    <span className="dosha-icon-label">Kapha</span>
                  </div>
                </div>
                <h2 className="intro-title">Discover Your Ayurvedic Body Type</h2>
                <p className="intro-desc">
                  This free dosha quiz walks through 25 quick questions across body, mind, digestion, sleep, and stress to reveal your Ayurvedic body type — whether you're Vata, Pitta, Kapha, or a combination — with a full percentage breakdown and personalized recommendations.
                </p>
                <p style={{ fontSize: "0.85rem", color: "#7a6a58", lineHeight: 1.6, marginTop: "-0.5rem", marginBottom: "1.5rem" }}>
                  An educational tool, not a medical assessment. No email needed to see your results.
                </p>
                <button className="start-btn" onClick={handleStart}>
                  Start My Free Dosha Quiz →
                </button>
                <div style={{ fontSize: "0.9rem", color: "#7a6a58", marginTop: "0.75rem", fontWeight: 600 }}>
                  No email required
                </div>
                <div style={{ fontSize: "0.8rem", color: "#a89880", marginTop: "1rem", letterSpacing: "0.05em" }}>
                  25 questions  ·  Personalized report  ·  Meal plan  ·  Movement plan  ·  Herbal recommendations
                </div>
              </div>
            </div>
          ) : !showResult ? (
            <div style={{ minHeight: "100vh", width: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "24px", paddingTop: "40px", backgroundColor: "#1a3328" }}>
              <div style={{ textAlign: "center", marginBottom: "24px" }}>
                <span style={{ fontWeight: "bold", fontSize: "24px", color: "#ffffff" }}>DoshaFlow</span>
              </div>
              <div style={{
                backgroundColor: "#ffffff",
                borderRadius: "20px",
                padding: "40px",
                boxShadow: "0 4px 24px rgba(0,0,0,0.15)",
                maxWidth: "780px",
                width: "100%",
                margin: "0 auto"
              }}>
                <div style={{ backgroundColor: "#e8d9c5", color: "#7a5c3a", fontWeight: 600, padding: "4px 12px", borderRadius: "999px", fontSize: "11px", letterSpacing: "0.08em", textTransform: "uppercase", display: "inline-block", marginBottom: "1.5rem" }}>Dosha Quiz</div>

                <div className="progress-bar-wrap">
                  <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
                </div>
                <div className="progress-label">
                  <span>Question {current + 1} of {questions.length}</span>
                  <span>{progress}% complete</span>
                </div>

                <div style={{ backgroundColor: "#e8d9c5", color: "#7a5c3a", fontWeight: 600, padding: "4px 12px", borderRadius: "999px", fontSize: "11px", letterSpacing: "0.08em", textTransform: "uppercase", display: "inline-block", marginBottom: "1rem" }}>{q.category}</div>
                <div className="question-text">{q.question}</div>

                {q.answers.map((a, i) => {
                  const isSelected = selected === i
                  const isHovered = hoveredCard === i
                  return (
                    <button
                      key={i}
                      onClick={() => handleSelect(i)}
                      onMouseEnter={() => setHoveredCard(i)}
                      onMouseLeave={() => setHoveredCard(null)}
                      style={isSelected ? {
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        backgroundColor: '#b5763a',
                        border: '2px solid #b5763a',
                        borderRadius: '12px',
                        padding: '18px 20px',
                        width: '100%',
                        color: '#ffffff',
                        cursor: 'pointer',
                        marginBottom: '12px',
                        textAlign: 'left',
                        fontSize: '0.98rem',
                        lineHeight: 1.5,
                        fontFamily: 'inherit',
                        fontWeight: 500,
                      } : {
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        backgroundColor: isHovered ? '#eddfc9' : '#f5ede0',
                        border: isHovered ? '1.5px solid #c49a6c' : '1.5px solid #d4b896',
                        borderRadius: '12px',
                        padding: '18px 20px',
                        width: '100%',
                        cursor: 'pointer',
                        marginBottom: '12px',
                        textAlign: 'left',
                        color: '#2c2218',
                        fontSize: '0.98rem',
                        lineHeight: 1.5,
                        fontFamily: 'inherit',
                        fontWeight: 400,
                        transition: 'all 150ms ease',
                      }}
                    >
                      <span>{a.text}</span>
                      {isSelected && (
                        <span style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: "24px",
                          height: "24px",
                          backgroundColor: "white",
                          color: "#b5763a",
                          borderRadius: "50%",
                          fontSize: "1rem",
                          fontWeight: 700,
                          flexShrink: 0,
                          marginLeft: "1rem",
                        }}>✓</span>
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
          ) : (
            <>
              <div className="result-header">
                <div className="result-tag" style={{ background: result.kitColor }}>Your DoshaFlow Profile</div>
                <div className="result-title">{result.title}</div>
                <div className="result-subtitle">{result.subtitle}</div>
              </div>

              <div className="dosha-bars">
                <h3>Your Dosha Percentages</h3>
                <div className="dosha-bar-row">
                  <div className="dosha-bar-label"><span>Vata (Air & Space)</span><span className="dosha-bar-pct">{vPct}%</span></div>
                  <div className="dosha-bar-track"><div className="dosha-bar-fill" style={{ width: `${vPct}%`, background: "#5a8fa3" }} /></div>
                </div>
                <div className="dosha-bar-row">
                  <div className="dosha-bar-label"><span>Pitta (Fire & Water)</span><span className="dosha-bar-pct">{pPct}%</span></div>
                  <div className="dosha-bar-track"><div className="dosha-bar-fill" style={{ width: `${pPct}%`, background: "#b85c3a" }} /></div>
                </div>
                <div className="dosha-bar-row">
                  <div className="dosha-bar-label"><span>Kapha (Earth & Water)</span><span className="dosha-bar-pct">{kPct}%</span></div>
                  <div className="dosha-bar-track"><div className="dosha-bar-fill" style={{ width: `${kPct}%`, background: "#4a6741" }} /></div>
                </div>
              </div>

              {!revealed ? (
                <>
                  <div className="kit-cta email-gate" ref={emailCtaRef} style={{ background: `linear-gradient(135deg, ${result.kitColor} 0%, ${result.kitColor}cc 100%)` }}>
                    <div className="kit-cta-eyebrow">Your full plan is ready</div>
                    <h3>Where should we send your {result.title} plan?</h3>
                    <p>Your morning routine, foods, sleep and stress habits, three things to try this week, and a {seasonLabel} guide for {DOSHA_NAMES[dominant]} that isn&apos;t on the website. Free, and yours to keep.</p>
                    {emailForm("top")}
                  </div>
                  <button
                    type="button"
                    className="skip-btn"
                    onClick={() => {
                      trackEvent("email_gate_skip", { ...getAttribution(), dosha_result: type })
                      setRevealed(true)
                    }}
                  >
                    Skip and show my full result here
                  </button>
                </>
              ) : (
                <>
                  {submitted && (
                    <div className="sent-banner" role="status" style={{ borderColor: result.kitColor }}>
                      {planSent
                        ? `Sent. Your ${result.title} plan is on its way to your inbox. Here's your full result.`
                        : "You're on the list. Here's your full result."}
                    </div>
                  )}
                  <p className="result-description">{result.description}</p>

                  <div className="result-grid">
                    <div className="result-card">
                      <h4>Dominant Pattern: {DOSHA_NAMES[dominant]}</h4>
                      <p className="result-card-text">{DOSHA_PATTERN[dominant]}</p>
                    </div>
                    <div className="result-card">
                      <h4>Secondary Pattern: {DOSHA_NAMES[secondary]}</h4>
                      <p className="result-card-text">{DOSHA_PATTERN[secondary]}</p>
                    </div>
                    <div className="result-card">
                      <h4>Your Strongest Tendencies</h4>
                      <ul>{result.strengths.map((s, i) => <li key={i}>{s}</li>)}</ul>
                    </div>
                    <div className="result-card">
                      <h4>What May Throw You Off Balance</h4>
                      <ul>{result.watchFor.map((s, i) => <li key={i}>{s}</li>)}</ul>
                    </div>
                    <div className="result-card">
                      <h4>Morning Routine</h4>
                      <ul>{plan.morning.map((s, i) => <li key={i}>{s}</li>)}</ul>
                    </div>
                    <div className="result-card">
                      <h4>Food Suggestions</h4>
                      <ul>{result.diet.map((s, i) => <li key={i}>{s}</li>)}</ul>
                    </div>
                    <div className="result-card">
                      <h4>Sleep Suggestions</h4>
                      <ul>{plan.sleep.map((s, i) => <li key={i}>{s}</li>)}</ul>
                    </div>
                    <div className="result-card">
                      <h4>Stress-Support Habits</h4>
                      <ul>{plan.stress.map((s, i) => <li key={i}>{s}</li>)}</ul>
                    </div>
                    <div className="result-card">
                      <h4>Movement</h4>
                      <ul>{result.movement.map((s, i) => <li key={i}>{s}</li>)}</ul>
                    </div>
                    <div className="result-card result-card-highlight">
                      <h4>Three Things to Try This Week</h4>
                      <ol>{plan.thisWeek.map((s, i) => <li key={i}>{s}</li>)}</ol>
                    </div>
                  </div>

                  <div className="result-card" style={{ marginBottom: "1.5rem" }}>
                    <h4>Herbs Traditionally Used for Your Type</h4>
                    <ul style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", listStyle: "none", padding: 0, margin: 0 }}>
                      {result.herbs.map((h, i) => (
                        <li key={i} style={{ background: "#f5f0e8", border: "1px solid #e0d8cc", borderRadius: "2rem", padding: "0.2rem 0.7rem", fontSize: "0.8rem", color: "#7a5c3e", fontWeight: 600 }}>{h}</li>
                      ))}
                    </ul>
                    <p className="result-card-text" style={{ marginTop: "0.75rem" }}>
                      Check with a doctor or pharmacist before taking any herbal supplement, especially if you are pregnant, breastfeeding or take medication.
                    </p>
                  </div>

                  {!submitted && (
                    <div className="email-save" style={{ borderColor: result.kitColor }}>
                      <h3>Want to keep all of this?</h3>
                      <p>Close this tab and it&apos;s gone. Email yourself your {result.title} result and plan, with your {seasonLabel} guide.</p>
                      {emailForm("bottom")}
                    </div>
                  )}

                  <p className="result-disclaimer">
                    Your result describes traditional Ayurvedic tendencies for education and self-understanding. It is not a medical assessment or diagnosis. An online quiz is a starting point; a trained Ayurvedic practitioner can assess you in much more depth.
                  </p>

                  <div className="kit-offer">
                    <div className="kit-offer-eyebrow">A free gift for your next step</div>
                    <h3>Your free 7-day plan for {result.title}</h3>
                    <p>{freeKitLine(type)}</p>
                    <a
                      href="/kit"
                      className="kit-offer-btn"
                      style={{ background: result.kitColor }}
                      onClick={() => trackEvent("kit_offer_click", { ...getAttribution(), dosha_result: type, placement: "bottom" })}
                    >
                      Get the free Dosha Kit
                    </a>
                    <p className="kit-offer-note">
                      Free PDF, no payment. Or read the free{" "}
                      <a
                        href={`/${DOSHA_NAMES[dominant].toLowerCase()}`}
                        style={{ color: "#7a5c3e", fontWeight: 600 }}
                        onClick={() => trackEvent("guide_next_step_click", { ...getAttribution(), dosha_result: type, guide: DOSHA_NAMES[dominant].toLowerCase() })}
                      >
                        {DOSHA_NAMES[dominant]} guide
                      </a>
                      {type.length === 2 && (
                        <>
                          {" "}and the{" "}
                          <a href={`/${DOSHA_NAMES[secondary].toLowerCase()}`} style={{ color: "#7a5c3e", fontWeight: 600 }}>
                            {DOSHA_NAMES[secondary]} guide
                          </a>
                        </>
                      )}
                      .
                    </p>
                  </div>

                  <div className="share-row">
                    <button
                      onClick={() => {
                        const text = `I just took the DoshaFlow dosha quiz — I'm ${result.title} 🌿\nVata ${vPct}% · Pitta ${pPct}% · Kapha ${kPct}%\n\nFind your type → https://www.doshaflow.com/quiz`
                        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`, '_blank')
                      }}
                    >
                      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                      X
                    </button>
                    <button
                      onClick={() => {
                        window.open('https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fwww.doshaflow.com%2Fquiz', '_blank')
                      }}
                    >
                      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                      Facebook
                    </button>
                    <button
                      onClick={() => {
                        const text = `I'm ${result.title} 🌿 Vata ${vPct}% · Pitta ${pPct}% · Kapha ${kPct}% — find your dosha at doshaflow.com/quiz`
                        navigator.clipboard.writeText(text)
                        setCopied(true)
                        setTimeout(() => setCopied(false), 2000)
                      }}
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                      {copied ? "Copied!" : "Copy link"}
                    </button>
                  </div>
                </>
              )}

              <button className="retake-btn" onClick={() => { setShowIntro(true); setCurrent(0); setAnswers([]); setSelected(null); setShowResult(false); setEmail(""); setEmailError(""); setSubmitted(false); setPlanSent(false); setRevealed(false); startTimeRef.current = null; }}>
                Retake the quiz
              </button>
            </>
          )}
        </div>
      </div>

      <section className="quiz-content">
        <div className="quiz-content-inner quiz-content-below">
          <h2>What Your Dosha Type Tells You</h2>
          <p>
            <strong>Vata dominant:</strong> You tend toward anxiety, irregular digestion, and
            light sleep. Cold, dry, and variable by nature — you need grounding, warmth, and
            routine.
          </p>
          <p>
            <strong>Pitta dominant:</strong> You tend toward inflammation, strong hunger, and
            intensity. Hot and sharp by nature — you need cooling, moderation, and release.
          </p>
          <p>
            <strong>Kapha dominant:</strong> You tend toward sluggishness, slow digestion, and
            steady mood. Heavy and cool by nature — you need stimulation, lightness, and movement.
          </p>
          <p>
            Most people are a combination. The quiz identifies your primary dosha and secondary
            dosha so you get guidance that reflects your actual pattern, not a generic type.
          </p>

          <h2>What Your Result Includes</h2>
          <ul>
            <li>Your Vata, Pitta, and Kapha percentages, out of 100.</li>
            <li>Your result type: a single dosha, a two-dosha type, or tridoshic (all three close).</li>
            <li>What that pattern tends to look like in digestion, sleep, energy, and stress.</li>
            <li>What tends to throw your type off balance.</li>
            <li>Starting guidance on your morning routine, food, sleep, stress, movement, and herbs.</li>
            <li>Three things to try this week.</li>
          </ul>
          <p>
            Your type and percentages show straight away. You can have the full plan emailed to you, or tap Skip to see it right on the page.
          </p>

          <h2>If You Get a Two-Dosha Result</h2>
          <p>
            When your top two doshas land within 15 points of each other, the quiz gives you a
            two-dosha type instead of a single one. Each pairing has its own guide:
          </p>
          <p>
            <strong>Vata-Pitta:</strong> quick, driven, and prone to burning out on an irregular
            schedule. Read the <a href="/blog/vata-pitta-dosha">Vata-Pitta guide</a>.
          </p>
          <p>
            <strong>Vata-Kapha:</strong> runs cold, with slow-starting digestion and energy that
            swings between restless and heavy. Read the{" "}
            <a href="/blog/vata-kapha-dosha">Vata-Kapha guide</a>.
          </p>
          <p>
            <strong>Pitta-Kapha:</strong> strong and steady, but prone to heat and heaviness at
            once. Read the <a href="/blog/pitta-kapha-dosha">Pitta-Kapha guide</a>.
          </p>
          <p>
            If all three land within 15 points, your result is tridoshic. The{" "}
            <a href="/blog/vata-pitta-kapha-explained">guide to Vata, Pitta, and Kapha</a> explains
            how the three work together.
          </p>

          <h2>How This Quiz Was Made</h2>
          <p>
            The 25 questions were written in-house at DoshaFlow from the traditional Ayurvedic
            descriptions of each dosha. Each answer points to Vata, Pitta, or Kapha, and your
            percentages are simply how your answers split between the three. Our{" "}
            <a href="/transparency">transparency page</a> explains how we write and review
            content, and where our evidence comes from.
          </p>

          <h2>What Makes a Good Online Dosha Quiz</h2>
          <p>
            People often ask which online dosha quiz is the best or the most accurate. No online
            quiz is a clinical test, and an in-person consultation with a trained Ayurvedic
            practitioner goes much deeper. Still, some quizzes are far more useful than others.
            These are the things worth looking for, and how this one handles each:
          </p>
          <ul>
            <li>
              <strong>It asks about your whole life, not this week.</strong> Your constitution
              (prakriti) is your lifelong baseline. This quiz asks you to answer for your usual
              patterns, so a stressful month doesn&rsquo;t decide your type.
            </li>
            <li>
              <strong>It covers more than your body.</strong> The 25 questions span seven areas:
              body and build, digestion and appetite, sleep, energy, mind and thinking, stress and
              emotions, and everyday tendencies.
            </li>
            <li>
              <strong>It shows percentages, not one label.</strong> You see how your answers split
              across Vata, Pitta, and Kapha, out of 100.
            </li>
            <li>
              <strong>It handles blends.</strong> Most people are a mix. When your top two doshas
              are within 15 points, you get a two-dosha type such as Vata-Pitta, and when all three
              are within 15 points, you get a tridoshic result.
            </li>
            <li>
              <strong>It tells you what to do next.</strong> Your result comes with starting
              guidance on sleep, digestion, stress, food, movement, and your morning routine, plus
              three things to try this week.
            </li>
            <li>
              <strong>It doesn&rsquo;t hold your result hostage.</strong> There is no email gate.
              Your full result shows on screen, and emailing yourself the plan is optional.
            </li>
            <li>
              <strong>It is honest about its limits.</strong> A dosha quiz is an educational
              starting point. It can&rsquo;t diagnose anything, and it isn&rsquo;t a substitute
              for medical care.
            </li>
          </ul>

          <h2>Dosha Quiz: Frequently Asked Questions</h2>
          <div className="quiz-faq-item">
            <h3>What is the most accurate dosha quiz?</h3>
            <p>
              No online dosha quiz is clinically validated, so treat any result, including this
              one, as a starting point. The most useful quizzes ask about your lifelong patterns,
              cover digestion, sleep, energy, and stress as well as your body, show a percentage
              for each dosha, and handle two-dosha results. For a deeper reading, a trained
              Ayurvedic practitioner can assess you in person.
            </p>
          </div>
          <div className="quiz-faq-item">
            <h3>Is the dosha quiz really free?</h3>
            <p>
              Yes. The quiz and your full result are free, with no sign-up and no email needed.
              After your result, you can email yourself a free starter plan or download the free
              7-day Dosha Kit for your type.
            </p>
          </div>
          <div className="quiz-faq-item">
            <h3>How accurate is the dosha quiz?</h3>
            <p>
              This dosha quiz assesses physical and psychological tendencies across digestion,
              sleep, stress response, energy, and body type. It is not a clinical assessment — it
              is an educational starting point for understanding your Ayurvedic body type. The more
              honestly you answer about your lifelong patterns (rather than how you feel today), the
              more useful your result.
            </p>
          </div>
          <div className="quiz-faq-item">
            <h3>Can my dosha change?</h3>
            <p>
              Your core constitution (prakriti) stays consistent throughout your life. Your current
              state (vikriti) shifts with stress, diet, season, and lifestyle. This free dosha quiz
              estimates your prakriti, so answer for your lifelong patterns. If a dosha feels much
              stronger than usual right now, that is your current imbalance, and it is the part you
              can actively rebalance.
            </p>
          </div>
          <div className="quiz-faq-item">
            <h3>What happens after I take the quiz?</h3>
            <p>
              You get your Ayurvedic body type result instantly — with a Vata, Pitta, and Kapha
              percentage breakdown, an explanation of what it means, and personalized guidance on
              diet, daily routine, movement, and the most common imbalances for your type. No email
              is required to see your results.
            </p>
          </div>
          <div className="quiz-faq-item">
            <h3>Is this medical advice?</h3>
            <p>
              No. This dosha quiz is for education and self-understanding only — it is not medical
              advice, diagnosis, or treatment. Ayurveda is a complementary practice, so consult a
              qualified healthcare professional for any medical concern or before changing your
              diet, supplements, or routine.
            </p>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "What is the most accurate dosha quiz?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No online dosha quiz is clinically validated, so treat any result, including this one, as a starting point. The most useful quizzes ask about your lifelong patterns, cover digestion, sleep, energy, and stress as well as your body, show a percentage for each dosha, and handle two-dosha results. For a deeper reading, a trained Ayurvedic practitioner can assess you in person.",
                },
              },
              {
                "@type": "Question",
                name: "Is the dosha quiz really free?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. The quiz and your full result are free, with no sign-up and no email needed. After your result, you can email yourself a free starter plan or download the free 7-day Dosha Kit for your type.",
                },
              },
              {
                "@type": "Question",
                name: "How accurate is the dosha quiz?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "This dosha quiz assesses physical and psychological tendencies across digestion, sleep, stress response, energy, and body type. It is not a clinical assessment; it is an educational starting point for understanding your Ayurvedic body type. The more honestly you answer about your lifelong patterns, the more useful your result.",
                },
              },
              {
                "@type": "Question",
                name: "Can my dosha change?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Your core constitution (prakriti) stays consistent throughout your life. Your current state (vikriti) shifts with stress, diet, season, and lifestyle. This free dosha quiz estimates your prakriti, so answer for your lifelong patterns. If a dosha feels much stronger than usual right now, that is your current imbalance, and it is the part you can actively rebalance.",
                },
              },
              {
                "@type": "Question",
                name: "What happens after I take the quiz?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "You get your Ayurvedic body type result instantly, with a Vata, Pitta, and Kapha percentage breakdown, an explanation of what it means, and personalized guidance on diet, daily routine, movement, and the most common imbalances for your type. No email is required to see your results.",
                },
              },
              {
                "@type": "Question",
                name: "Is this medical advice?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. This dosha quiz is for education and self-understanding only; it is not medical advice, diagnosis, or treatment. Ayurveda is a complementary practice, so consult a qualified healthcare professional for any medical concern or before changing your diet, supplements, or routine.",
                },
              },
            ],
          }),
        }}
      />
      <Footer />
    </>
  )
}
