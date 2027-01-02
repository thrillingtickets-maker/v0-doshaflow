// The 14-day Retreat Journal (Bengaluru, May 25 to June 7, 2026), in order.
// One source for the /journal guide and the "Day N of 14" box and previous /
// next links on each day's post. Summaries describe what each entry covers;
// they never add to or change the journal entries themselves.

export type RetreatDay = {
  day: number
  slug: string
  /** What the entry covers, in one line. */
  summary: string
  /** Treatments and sessions named in the entry. */
  treatments: string[]
}

export const RETREAT_DAYS: RetreatDay[] = [
  {
    day: 1,
    slug: "retreat-day-1",
    summary: "Arriving, the first long consultation and pulse reading, and a first warm oil massage.",
    treatments: ["Intake consultation", "Abhyanga"],
  },
  {
    day: 2,
    slug: "retreat-day-2",
    summary: "The grounds, the daily schedule, a second Abhyanga and a herbal head treatment finished with a leaf wrap.",
    treatments: ["Abhyanga", "Herbal head treatment"],
  },
  {
    day: 3,
    slug: "retreat-day-3",
    summary: "The first full night of sleep, an upset stomach the doctor linked to clearing ama, a garden walk and Shirodhara.",
    treatments: ["Abhyanga", "Shirodhara"],
  },
  {
    day: 4,
    slug: "retreat-day-4",
    summary: "A nadi pariksha pulse reading, the doctor's instruction to rest, and a herbal steam.",
    treatments: ["Nadi pariksha", "Abhyanga", "Swedana"],
  },
  {
    day: 5,
    slug: "retreat-day-5",
    summary: "A yoga class that eased years of back tightness, smaller portions, Takradhara and a sound bath.",
    treatments: ["Yoga", "Takradhara", "Sound bath"],
  },
  {
    day: 6,
    slug: "retreat-day-6",
    summary: "Saying no to a treatment, a tiny temple in town and dinner with new friends.",
    treatments: ["A skipped treatment"],
  },
  {
    day: 7,
    slug: "retreat-day-7",
    summary: "One week in: steamed meals, a herbal bolus massage, a hair treatment and what comes next.",
    treatments: ["Kizhi (pinda sweda)", "Herbal hair treatment"],
  },
  {
    day: 8,
    slug: "retreat-day-8",
    summary: "The first basti, the wooden steam box, a cooking class and an evening walk with other guests.",
    treatments: ["Basti", "Swedana", "Cooking class"],
  },
  {
    day: 9,
    slug: "retreat-day-9",
    summary: "A clinic visit for a small cut, a frank talk with the doctor, a private sound bath and a wave of sadness.",
    treatments: ["Basti", "Sound bath", "Massage"],
  },
  {
    day: 10,
    slug: "retreat-day-10",
    summary: "The second-to-last basti, a lot of walking, a sudden craving and the plan for going home.",
    treatments: ["Basti"],
  },
  {
    day: 11,
    slug: "retreat-day-11",
    summary: "Tests in town, 18,000 steps, small meals and an honest look at the mental side of recovery.",
    treatments: ["Walking"],
  },
  {
    day: 12,
    slug: "retreat-day-12",
    summary: "The last basti, results explained slowly, and a temple blessing with a bell.",
    treatments: ["Yoga", "Basti"],
  },
  {
    day: 13,
    slug: "retreat-day-13",
    summary: "A dry powder scrub and herbal facial, the lunch menu explained, and writing the plan for home.",
    treatments: ["Dry powder scrub", "Herbal facial"],
  },
  {
    day: 14,
    slug: "retreat-day-14",
    summary: "A last oil treatment, packing, goodbyes and what comes home.",
    treatments: ["Oil head treatment"],
  },
]

export const RETREAT_LENGTH = RETREAT_DAYS.length

export function getRetreatDay(slug: string): RetreatDay | undefined {
  return RETREAT_DAYS.find((d) => d.slug === slug)
}

/** First retreat photo in a post's HTML, for the journal's day cards. */
export function firstRetreatImage(content: string): { src: string; alt: string } | null {
  const m = content.match(/<img[^>]*src="(\/images\/retreat\/[^"]+)"[^>]*>/)
  if (!m) return null
  const alt = m[0].match(/alt="([^"]*)"/)?.[1] ?? ""
  return { src: m[1], alt }
}
