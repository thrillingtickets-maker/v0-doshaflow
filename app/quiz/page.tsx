"use client"

import { useEffect, useRef, useState } from "react"
import { trackEvent, getAttribution, sanitizeSourceSlug } from "@/lib/analytics"
import { DOSHA_NAMES, DOSHA_PATTERN, DOSHA_PLAN, type DoshaKey } from "@/lib/dosha-plan"
import { classifyDoshaResult } from "@/lib/dosha-result"
import { KIT_PRICE } from "@/lib/kit"

const questions = [
  // PHYSICAL CONSTITUTION
  {
    category: "Body & Build",
    question: "How would you describe your natural body frame?",
    answers: [
      { text: "Thin and light — I struggle to gain weight no matter what I eat", dosha: "V" },
      { text: "Medium and athletic — fairly well-proportioned, gain and lose weight moderately", dosha: "P" },
      { text: "Larger and solid — I gain weight easily and lose it slowly", dosha: "K" },
    ],
  },
  {
    category: "Body & Build",
    question: "What best describes your skin?",
    answers: [
      { text: "Dry, thin, or rough — tends toward flakiness, feels cool to touch", dosha: "V" },
      { text: "Warm, soft, sensitive — prone to redness, breakouts, or flushing", dosha: "P" },
      { text: "Oily, smooth, and thick — moist and cool, rarely reacts", dosha: "K" },
    ],
  },
  {
    category: "Body & Build",
    question: "What is your hair like naturally (before any treatments)?",
    answers: [
      { text: "Dry, frizzy, brittle, or thin — hard to manage in dry weather", dosha: "V" },
      { text: "Fine, straight, tends to thin or gray earlier than expected", dosha: "P" },
      { text: "Thick, lustrous, wavy or curly — gets oily quickly", dosha: "K" },
    ],
  },
  {
    category: "Body & Build",
    question: "How would you describe your eyes?",
    answers: [
      { text: "Small or narrow, dark, quick and restless — tend to be dry", dosha: "V" },
      { text: "Medium, sharp or intense, often light-colored or piercing", dosha: "P" },
      { text: "Large, calm, and soft — naturally moist and beautiful", dosha: "K" },
    ],
  },
  // DIGESTION & APPETITE
  {
    category: "Digestion & Appetite",
    question: "How would you describe your appetite?",
    answers: [
      { text: "Unpredictable — sometimes ravenous, sometimes I forget to eat entirely", dosha: "V" },
      { text: "Strong and regular — I get irritable or headachy if meals are delayed", dosha: "P" },
      { text: "Low but steady — I can easily skip meals without much discomfort", dosha: "K" },
    ],
  },
  {
    category: "Digestion & Appetite",
    question: "How quickly do you digest food?",
    answers: [
      { text: "Unpredictably — sometimes fast, sometimes I feel bloated and gassy", dosha: "V" },
      { text: "Quickly — I process food fast and can handle most things", dosha: "P" },
      { text: "Slowly — I often feel heavy after eating and stay full for a long time", dosha: "K" },
    ],
  },
  {
    category: "Digestion & Appetite",
    question: "What foods do you naturally gravitate toward?",
    answers: [
      { text: "Warm, oily, salty, or sweet foods — I dislike cold and raw food", dosha: "V" },
      { text: "Cooling, fresh, bitter, or sweet foods — I dislike very spicy or sour food", dosha: "P" },
      { text: "Spicy, pungent food — though I'm often drawn to heavy sweets and dairy despite knowing better", dosha: "K" },
    ],
  },
  {
    category: "Digestion & Appetite",
    question: "How are your bowel movements typically?",
    answers: [
      { text: "Irregular — I tend toward constipation, dryness, or inconsistency", dosha: "V" },
      { text: "Regular and loose — under stress I tend toward diarrhea or loose stools", dosha: "P" },
      { text: "Regular but slow and heavy — occasional mucus", dosha: "K" },
    ],
  },
  // SLEEP
  {
    category: "Sleep",
    question: "How do you sleep?",
    answers: [
      { text: "Light and interrupted — hard to fall asleep, wake easily, vivid or anxious dreams", dosha: "V" },
      { text: "Moderate — fall asleep okay but wake up early, intense dreams", dosha: "P" },
      { text: "Deep and long — hard to wake up, sleep 8-9+ hours, feel groggy in the morning", dosha: "K" },
    ],
  },
  {
    category: "Sleep",
    question: "How do you feel when you wake up?",
    answers: [
      { text: "Already anxious or planning — or foggy and slow despite sleeping", dosha: "V" },
      { text: "Alert and ready to go — slight irritability until I've had coffee or food", dosha: "P" },
      { text: "Slow and groggy — I need significant time before I feel functional", dosha: "K" },
    ],
  },
  // ENERGY
  {
    category: "Energy Patterns",
    question: "How would you describe your energy throughout the day?",
    answers: [
      { text: "Bursts of high energy followed by exhaustion — very inconsistent", dosha: "V" },
      { text: "Steady and purposeful until late afternoon, then fades", dosha: "P" },
      { text: "Slow to start, builds gradually through the day, most alive in the evening", dosha: "K" },
    ],
  },
  {
    category: "Energy Patterns",
    question: "How do you relate to physical exercise?",
    answers: [
      { text: "I love moving but exhaust quickly — I do best with gentle, consistent activity", dosha: "V" },
      { text: "I love intensity and competition — I push hard and sometimes too hard", dosha: "P" },
      { text: "I prefer slow, steady activities — I need external motivation to exercise consistently", dosha: "K" },
    ],
  },
  {
    category: "Energy Patterns",
    question: "What is your natural pace of life?",
    answers: [
      { text: "Fast and busy — always moving, hard to slow down or sit still", dosha: "V" },
      { text: "Purposeful and efficient — not necessarily rushing but always productive", dosha: "P" },
      { text: "Slow and steady — I enjoy pausing and am rarely in a hurry", dosha: "K" },
    ],
  },
  // MIND & MENTAL
  {
    category: "Mind & Thinking",
    question: "How is your memory?",
    answers: [
      { text: "I learn quickly but forget quickly — short-term sharp, long-term unreliable", dosha: "V" },
      { text: "Good and selective — I remember what matters and what I've decided to track", dosha: "P" },
      { text: "I learn slowly but remember deeply — once something is in, it stays forever", dosha: "K" },
    ],
  },
  {
    category: "Mind & Thinking",
    question: "How would you describe your thinking style?",
    answers: [
      { text: "Creative and rapid — I jump between ideas easily, struggle to focus for long", dosha: "V" },
      { text: "Analytical and precise — I think in goals, problems, and solutions", dosha: "P" },
      { text: "Methodical and thorough — I'm slow to decide but rarely second-guess myself", dosha: "K" },
    ],
  },
  {
    category: "Mind & Thinking",
    question: "How do you make decisions?",
    answers: [
      { text: "Quickly but often second-guess myself afterward — my mind changes", dosha: "V" },
      { text: "Confidently and decisively after analysis — I commit to my logic", dosha: "P" },
      { text: "Slowly and carefully — I take time, but once I decide I rarely change", dosha: "K" },
    ],
  },
  {
    category: "Mind & Thinking",
    question: "How do you speak?",
    answers: [
      { text: "Fast and enthusiastic — I talk a lot, jump topics, trail off mid-sentence", dosha: "V" },
      { text: "Direct and sharp — I get to the point, can be blunt", dosha: "P" },
      { text: "Slow and deliberate — I think before speaking, calm and measured", dosha: "K" },
    ],
  },
  // STRESS & EMOTIONS
  {
    category: "Stress & Emotions",
    question: "When you're under significant stress, you tend to:",
    answers: [
      { text: "Become anxious, scattered, overwhelmed — your mind races and you can't focus", dosha: "V" },
      { text: "Become irritable, controlling, or critical — you need to fix the problem immediately", dosha: "P" },
      { text: "Withdraw, go quiet, overeat, or shut down — you wait for it to pass", dosha: "K" },
    ],
  },
  {
    category: "Stress & Emotions",
    question: "Your deepest emotional challenge is:",
    answers: [
      { text: "Anxiety and fear — the 'what ifs' and worst-case scenarios", dosha: "V" },
      { text: "Anger and frustration — injustice, incompetence, or losing control of outcomes", dosha: "P" },
      { text: "Attachment and low mood — difficulty letting go, comfort-seeking, sadness", dosha: "K" },
    ],
  },
  {
    category: "Stress & Emotions",
    question: "How do you handle conflict?",
    answers: [
      { text: "I avoid it — I feel anxious and may say what others want to hear to keep the peace", dosha: "V" },
      { text: "I confront it directly — sometimes more aggressively than needed", dosha: "P" },
      { text: "I withdraw and go silent — I wait it out rather than engage", dosha: "K" },
    ],
  },
  // LIFESTYLE
  {
    category: "Lifestyle & Tendencies",
    question: "Your relationship with daily routine:",
    answers: [
      { text: "I resist it — schedules feel constraining, I prefer to follow my energy", dosha: "V" },
      { text: "I like structure but on my own terms — I set the schedule, I follow the schedule", dosha: "P" },
      { text: "I love routine — I feel unsettled and off without it", dosha: "K" },
    ],
  },
  {
    category: "Lifestyle & Tendencies",
    question: "What temperature do you prefer?",
    answers: [
      { text: "Always cold — I love warm weather and hate cold, wind, and drafts", dosha: "V" },
      { text: "I run warm — I love cool weather and hate heat, sun, and humidity", dosha: "P" },
      { text: "I'm comfortable in most temperatures but dislike cold and damp", dosha: "K" },
    ],
  },
  {
    category: "Lifestyle & Tendencies",
    question: "What drains your energy most?",
    answers: [
      { text: "Overstimulation, too many decisions, irregular schedules, and not enough alone time", dosha: "V" },
      { text: "Injustice, incompetence, waiting, and situations outside my control", dosha: "P" },
      { text: "Forced activity when I want to rest, conflict, and sudden unexpected change", dosha: "K" },
    ],
  },
  {
    category: "Lifestyle & Tendencies",
    question: "How do you typically spend money?",
    answers: [
      { text: "Impulsively — I buy things on a whim and sometimes regret it", dosha: "V" },
      { text: "Intentionally — I research, decide, and commit to quality purchases", dosha: "P" },
      { text: "Carefully — I save, think long, and rarely spend on impulse", dosha: "K" },
    ],
  },
  {
    category: "Lifestyle & Tendencies",
    question: "Which statement feels most true about you right now?",
    answers: [
      { text: "I feel scattered, restless, or anxious — like I can't quite land anywhere", dosha: "V" },
      { text: "I feel driven but burned out — I've been pushing hard and the fire is running low", dosha: "P" },
      { text: "I feel heavy, stuck, or unmotivated — I know what I should do but can't seem to move", dosha: "K" },
    ],
  },
]

const results: Record<string, {
  title: string
  subtitle: string
  description: string
  strengths: string[]
  watchFor: string[]
  diet: string[]
  movement: string[]
  herbs: string[]
  kitColor: string
  kitLabel: string
}> = {
  V: {
    title: "Vata",
    subtitle: "Air & Space — The Creative",
    description: "You are primarily Vata — the constitution of movement, creativity, and change. Your mind is quick and your energy electric. You think fast, feel deeply, and generate ideas that others can't keep up with. The challenge is landing. Vata out of balance is traditionally described as scattered, restless and depleted, needing grounding the way a kite needs a string.",
    strengths: ["Creative and visionary", "Quick to learn and adapt", "Enthusiastic and expressive", "Sensitive and intuitive"],
    watchFor: ["Racing thoughts and restlessness", "Irregular sleep and digestion", "Exhaustion from overextension", "Tendency to start but not finish"],
    diet: ["Warm, oily, nourishing foods", "Regular mealtimes (especially important for Vata)", "Ghee, sesame oil, root vegetables, soups", "Avoid cold, raw, and dry foods"],
    movement: ["Slow, grounding yoga (yin, restorative)", "Walking in nature", "Swimming", "Avoid intense or erratic exercise"],
    herbs: ["Ashwagandha (traditionally for stress)", "Brahmi (mental clarity)", "Triphala (digestion)", "Shatavari (nourishment)"],
    kitColor: "#5a8fa3",
    kitLabel: "Vata Grounding Kit",
  },
  P: {
    title: "Pitta",
    subtitle: "Fire & Water — The Achiever",
    description: "You are primarily Pitta — the constitution of transformation, ambition, and fire. You are focused, driven, and capable of extraordinary output. Your digestion is strong, your mind is sharp, and your standards are high. The challenge is heat. Pitta out of balance burns through everything — relationships, body, and patience. The medicine is release, not more intensity.",
    strengths: ["Sharp intellect and focus", "Natural leadership", "Strong digestion and metabolism", "Committed and decisive"],
    watchFor: ["Irritability and anger under pressure", "Perfectionism and burnout", "Running hot (skin, digestion, temper)", "Difficulty switching off"],
    diet: ["Cooling, fresh, and sweet foods", "Coconut, cucumber, fennel, coriander", "Basmati rice, leafy greens, sweet fruits", "Avoid spicy, sour, and fermented foods"],
    movement: ["Moderate-intensity yoga", "Swimming and cycling", "Nature walks (not competitive)", "Avoid hot yoga or intense midday exercise"],
    herbs: ["Shatavari (cooling)", "Amalaki (traditionally cooling)", "Brahmi (calm focus)", "Rose (heart cooling)"],
    kitColor: "#b85c3a",
    kitLabel: "Pitta Cooling Kit",
  },
  K: {
    title: "Kapha",
    subtitle: "Earth & Water — The Nurturer",
    description: "You are primarily Kapha — the constitution of strength, loyalty, and endurance. You are the person others rely on, the steady presence in a storm, the one who remembers and holds. Your capacity for love is enormous. The challenge is inertia. Kapha out of balance settles into heaviness — physical, emotional, and motivational. The medicine is stimulation, movement, and heat.",
    strengths: ["Deeply loyal and caring", "Calm under pressure", "Strong endurance and stamina", "Excellent long-term memory"],
    watchFor: ["Sluggishness and low motivation", "Weight gain and water retention", "Attachment and difficulty with change", "Heavy or flat moods"],
    diet: ["Light, dry, spiced foods", "Millet, buckwheat, lentils, bitter greens", "Strong spices: ginger, black pepper, mustard seed", "Avoid dairy, heavy sweets, and cold food"],
    movement: ["Vigorous daily exercise (non-negotiable for Kapha)", "Brisk morning walks before eating", "Dynamic vinyasa yoga", "Strength training"],
    herbs: ["Trikatu (digestive fire)", "Guggul (metabolism)", "Ginger (stimulating)", "Honey (only Kapha-friendly sweetener)"],
    kitColor: "#4a6741",
    kitLabel: "Kapha Energizing Kit",
  },
  VP: {
    title: "Vata-Pitta",
    subtitle: "Air, Space & Fire — The Driven Creative",
    description: "You are Vata-Pitta — one of the most intellectually gifted and creatively ambitious constitutions. You have Vata's imagination and Pitta's drive, which means your ideas are both visionary and executable. The challenge: both doshas run hot and fast. You're prone to burning out from opposite directions — Vata exhausts from overstimulation, Pitta from overachievement. Grounding and cooling are your two most important practices.",
    strengths: ["Creative vision combined with focused execution", "Highly intelligent and quick", "Passionate and persuasive", "Adaptable under pressure"],
    watchFor: ["Restlessness combined with irritability", "Burnout from creative overwork", "Digestive irregularity that swings between Vata and Pitta patterns", "Sleep disrupted by both racing thoughts and early waking"],
    diet: ["Warm but not spicy — avoid extremes in either direction", "Ghee and cooling oils", "Sweet, bitter, and astringent tastes", "Regular mealtimes (Vata) with cooling foods (Pitta)"],
    movement: ["Moderate yoga — not too slow (Vata) or too intense (Pitta)", "Swimming is ideal for both", "Evening walks to cool Pitta and ground Vata"],
    herbs: ["Ashwagandha + Shatavari combination", "Brahmi (calms both doshas)", "Amalaki (cooling + nourishing)"],
    kitColor: "#7a6a3e",
    kitLabel: "Vata-Pitta Balance Kit",
  },
  VK: {
    title: "Vata-Kapha",
    subtitle: "Air, Space & Earth — The Sensitive Nurturer",
    description: "You are Vata-Kapha — a rare and interesting combination of the lightest and heaviest energies. You may feel like two different people: one restless and scattered, the other slow and heavy. Your challenge is that Vata and Kapha seem contradictory, which can make you feel inconsistent or hard to understand. The key is warmth — warming, stimulating practices balance both doshas simultaneously.",
    strengths: ["Deep creativity with steady follow-through", "Intuitive and empathetic", "Strong memory combined with quick learning", "Grounded imagination"],
    watchFor: ["Alternating restlessness and heaviness", "Digestive problems that don't fit one pattern", "Pulling in two directions — wanting change (Vata) while resisting it (Kapha)", "Energy that's either too much or too little"],
    diet: ["Warm, lightly spiced food is your sweet spot", "Avoid cold/raw (Vata) AND heavy/sweet (Kapha)", "Soups and stews with ginger and cumin", "Regular mealtimes are essential"],
    movement: ["Warm, moderate yoga — neither too gentle nor too intense", "Morning movement to activate Kapha", "Walking in warm weather"],
    herbs: ["Trikatu (warming both doshas)", "Ashwagandha (steadying)", "Ginger tea daily"],
    kitColor: "#6a7a3e",
    kitLabel: "Vata-Kapha Warming Kit",
  },
  PK: {
    title: "Pitta-Kapha",
    subtitle: "Fire, Earth & Water — The Powerhouse",
    description: "You are Pitta-Kapha — one of the most physically powerful constitutions. You have Pitta's intensity and Kapha's endurance, which means you can go hard and sustain it. You're often the most capable person in the room and the one others rely on. The challenge is that both doshas resist release — Pitta through control, Kapha through attachment. Learning to let go is your central practice.",
    strengths: ["Exceptional physical and mental stamina", "Strong leadership and reliability", "Methodical and strategic", "Deep loyalty and commitment"],
    watchFor: ["Stubbornness — both Pitta and Kapha resist change", "Weight gain combined with running hot", "Slow metabolic accumulation over time", "Tendency to take on too much and carry it alone"],
    diet: ["Light and cooling — avoid heavy, oily AND spicy foods", "Bitter greens, legumes, light grains", "Cooling spices: fennel, coriander, cumin", "Avoid dairy (Kapha) and spicy food (Pitta)"],
    movement: ["Regular vigorous exercise is essential", "Swimming and cycling ideal", "Avoid overheating (Pitta) but keep intensity high (Kapha)"],
    herbs: ["Amalaki (cooling + light)", "Guggul (metabolism)", "Turmeric (traditionally warming)"],
    kitColor: "#7a4a3e",
    kitLabel: "Pitta-Kapha Balance Kit",
  },
  T: {
    title: "Tridoshic",
    subtitle: "All Three Doshas — The Rare Balance",
    description: "You are Tridoshic — all three doshas are roughly in balance, which is considered rare and fortunate in Ayurveda. Your constitution is adaptable and resilient. The challenge is that you don't have a clear single direction for imbalance — you need to pay attention to season, stress, and lifestyle to understand which dosha is currently dominant and needs the most attention.",
    strengths: ["Highly adaptable to different environments and situations", "Balanced energy, digestion, and mood", "Natural resilience", "Can handle what others cannot"],
    watchFor: ["Current season and stress patterns — whichever dosha is currently dominant", "Tridoshic types can shift between all three imbalance patterns", "Pay close attention to what symptoms appear under stress"],
    diet: ["Follow seasonal eating — warming in winter (Vata/Kapha season), cooling in summer (Pitta season)", "Avoid extremes in any direction", "Fresh, whole, seasonal food is your best guide"],
    movement: ["Moderate, varied exercise that matches your energy on any given day", "Yoga, walking, swimming all work well"],
    herbs: ["Triphala (balances all three doshas)", "Ashwagandha (adaptogenic)", "Turmeric (maintains balance)"],
    kitColor: "#6a5a8a",
    kitLabel: "Tridoshic Balance Kit",
  },
}

function getResult(v: number, p: number, k: number) {
  const total = v + p + k
  const vPct = Math.round((v / total) * 100)
  const pPct = Math.round((p / total) * 100)
  const kPct = Math.round((k / total) * 100)
  const type: string = classifyDoshaResult(vPct, pPct, kPct)

  return { type, vPct, pPct, kPct, result: results[type] }
}

// One line under the kit offer, matched to the quiz result. Every kit has all
// three guides, so dual and tridoshic results are told which ones to start with.
function kitOfferLine(type: string): string {
  const names: Record<string, string> = { V: "Vata", P: "Pitta", K: "Kapha" }
  if (type === "T") {
    return "You get all three guides, so you can follow whichever dosha needs the most attention this season."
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
  const [personalized, setPersonalized] = useState(false)
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)
  const [emailError, setEmailError] = useState("")
  const startTimeRef = useRef<number | null>(null)
  const emailCtaRef = useRef<HTMLDivElement | null>(null)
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

  async function handleSubmit(event?: React.FormEvent) {
    event?.preventDefault()
    if (loading || submitted) return
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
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
          email,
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
      })
      setPersonalized(data?.personalized === true)
      setSubmitted(true)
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

  return (
    <>
      <style>{`
        .quiz-page { min-height: 100vh; background-color: #1a3328; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Georgia, serif; color: #2c2218; }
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
        .result-disclaimer { font-size: 0.85rem; line-height: 1.6; color: #e8d9c5; text-align: center; margin: 0 0 1.5rem; }
        .email-error { font-size: 0.85rem; margin-top: 0.75rem; font-weight: 600; }
        .result-card h4 { font-size: 0.72rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #7a5c3e; margin-bottom: 0.75rem; }
        .result-card ul { list-style: none; padding: 0; margin: 0; }
        .result-card ul li { font-size: 0.83rem; color: #2c2218; padding: 0.2rem 0; border-bottom: 1px solid #f5f0e8; line-height: 1.4; }
        .result-card ul li:last-child { border-bottom: none; }
        .result-card ul li::before { content: "· "; color: #c8843a; font-weight: 700; }
        .kit-cta { border-radius: 1.25rem; padding: 2rem; text-align: center; color: white; margin-bottom: 1rem; }
        .kit-cta h3 { font-size: 1.3rem; font-weight: 800; margin-bottom: 0.5rem; }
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
        .privacy-note { font-size: 0.72rem; opacity: 0.6; margin-top: 0.75rem; }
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
        .start-btn { background: linear-gradient(135deg, #c8843a 0%, #b5732a 100%); color: white; font-size: 1.25rem; font-weight: 800; padding: 1.3rem 3rem; border-radius: 2rem; border: none; cursor: pointer; transition: all 0.25s; font-family: inherit; letter-spacing: 0.2px; box-shadow: 0 6px 24px rgba(200,132,58,0.38); }
        .start-btn:hover { background: linear-gradient(135deg, #b5732a 0%, #a5621a 100%); transform: translateY(-2px); box-shadow: 0 10px 32px rgba(200,132,58,0.5); }
        @media (max-width: 600px) {
          .result-grid { grid-template-columns: 1fr; }
          .quiz-container { padding: 1.5rem 1.25rem 3rem; }
          .dosha-icons { gap: 1.25rem; }
          .dosha-icon-symbol { width: 48px; height: 48px; }
        }

        /* SEO / EDUCATIONAL CONTENT */
        .quiz-content { background: #f5f0e8; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Georgia, serif; color: #2c2218; }
        .quiz-content-inner { max-width: 720px; margin: 0 auto; padding: 4rem 1.5rem; }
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

      <section className="quiz-content">
        <div className="quiz-content-inner">
          <h1>Free Dosha Quiz: Discover Your Ayurvedic Body Type — Vata, Pitta, or Kapha</h1>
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
            sign-up and no email required to start.
          </p>
        </div>
      </section>

      <div className="quiz-page" style={showResult ? { backgroundColor: 'transparent' } : undefined}>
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

              <p className="result-disclaimer">
                Your result describes traditional Ayurvedic tendencies for education and self-understanding. It is not a medical assessment or diagnosis.
              </p>

              <div className="kit-offer">
                <div className="kit-offer-eyebrow">Your next step</div>
                <h3>Get your 7-day plan for {result.title}</h3>
                <p>{kitOfferLine(type)}</p>
                <a
                  href="/kit"
                  className="kit-offer-btn"
                  style={{ background: result.kitColor }}
                  onClick={() => trackEvent("kit_offer_click", { ...getAttribution(), dosha_result: type })}
                >
                  See the Dosha Kit, {KIT_PRICE}
                </a>
                <p className="kit-offer-note">Instant PDF download. 14-day refund if it isn&apos;t useful.</p>
              </div>

              <div className="kit-cta" ref={emailCtaRef} style={{ background: `linear-gradient(135deg, ${result.kitColor} 0%, ${result.kitColor}cc 100%)` }}>
                <h3>Email me my complete DoshaFlow plan</h3>
                <p>Save your results and receive a printable routine with food, sleep and stress-support suggestions for your profile.</p>
                {!submitted ? (
                  <form className="email-row" onSubmit={handleSubmit} noValidate>
                    <label htmlFor="quiz-email" className="sr-only">Email address</label>
                    <input
                      id="quiz-email"
                      type="email"
                      autoComplete="email"
                      className="email-input"
                      placeholder="Your email address"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      aria-invalid={emailError ? true : undefined}
                      aria-describedby={emailError ? "quiz-email-error" : undefined}
                    />
                    <button type="submit" className="kit-btn" style={{ color: result.kitColor }} disabled={loading}>
                      {loading ? "Sending..." : "Email my plan"}
                    </button>
                  </form>
                ) : (
                  <div className="success-note" role="status">
                    {personalized
                      ? "Done. Your DoshaFlow plan is on its way to your inbox."
                      : "Done. Check your inbox to confirm your subscription."}
                  </div>
                )}
                {emailError && <p id="quiz-email-error" className="email-error" role="alert">{emailError}</p>}
                <p className="privacy-note">Optional. Your full results are already shown above. Unsubscribe anytime.</p>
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

              <button className="retake-btn" onClick={() => { setShowIntro(true); setCurrent(0); setAnswers([]); setSelected(null); setShowResult(false); setEmail(""); setEmailError(""); setSubmitted(false); startTimeRef.current = null; }}>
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
            You see all of it on screen straight away. Emailing yourself the full plan is optional.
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

          <h2>Dosha Quiz: Frequently Asked Questions</h2>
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
    </>
  )
}
