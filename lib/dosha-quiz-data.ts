// Questions and result copy for the DoshaFlow dosha quiz. Shared by the
// /quiz page and the embeddable widget at /embed/dosha-quiz so both always
// ask the same questions and give the same results.

export type QuizAnswer = { text: string; dosha: "V" | "P" | "K" }
export type QuizQuestion = { category: string; question: string; answers: QuizAnswer[] }

export type QuizResultCopy = {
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
}

export const questions: QuizQuestion[] = [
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

export const results: Record<string, QuizResultCopy> = {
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
