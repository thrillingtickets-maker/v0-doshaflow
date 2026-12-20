import { getAllPosts } from "@/lib/posts"
import { isNoindexSlug } from "@/lib/seo"

// Pinterest: one RSS feed per board, so each new article pins itself to the
// right board, plus a 1000x1500 pin image for every page that can be pinned.
//   Feeds:  /pinterest/<board slug>.xml   (connect each in Pinterest: Settings > Bulk create Pins > Auto-publish)
//   Images: /pins/<slug>.png              (title on the image; used by the feeds)
//           /pins/<slug>-2.png            (a second design with a different title, for the bulk-upload sheet)
// A post goes to the first board whose test matches it. Posts that match no
// board (stress, body systems, editorials, the retreat journal, weight loss)
// and every noindex post are left off Pinterest.

export const SITE = "https://www.doshaflow.com"

export type PinPage = { slug: string; path: string; title: string; description: string; label: string; date: string; board: string | null }
export type Board = { slug: string; name: string; test: (slug: string, category: string) => boolean }

export const boards: Board[] = [
  { slug: "ayurvedic-winter-wellness", name: "Ayurvedic Winter Wellness", test: (s) => /winter|seasonal|immun|ojas|abhyanga/.test(s) },
  { slug: "dosha-diet-plans", name: "Dosha Diet Plans", test: (s) => /diet|foods-to-avoid/.test(s) },
  { slug: "ayurvedic-tea-guides", name: "Ayurvedic Tea Guides", test: (s, c) => c === "Tea" || /(^|-)tea(-|$)/.test(s) },
  { slug: "ayurvedic-morning-and-evening-routines", name: "Ayurvedic Morning and Evening Routines", test: (s) => /routine|tongue-scraping|oil-pulling|circadian|sleep-schedule/.test(s) },
  { slug: "know-your-dosha", name: "Vata, Pitta and Kapha: Know Your Dosha", test: (s, c) => c === "Doshas" || /^(quiz|vata|pitta|kapha)$/.test(s) },
]

// Each feed lists its newest items only, so a new account isn't flooded.
export const FEED_LIMIT = 12

// Pages outside the blog. The kit is kept out of the feeds on purpose: it's the
// one selling pin, scheduled by hand in the bulk-upload sheet.
const staticPages: Omit<PinPage, "board">[] = [
  { slug: "quiz", path: "/quiz", title: "Free Dosha Quiz: Discover Your Ayurvedic Body Type", description: "Find out if you're mostly Vata, Pitta or Kapha in about 3 minutes. Your results show on the page, with no email or sign-up.", label: "Free quiz", date: "2026-11-01" },
  { slug: "vata", path: "/vata", title: "Vata Dosha: A Complete Guide to the Air and Space Type", description: "What Vata dosha is, how it shows up, signs it's out of balance, and the food, routine and herbs that steady it.", label: "Vata", date: "2026-11-01" },
  { slug: "pitta", path: "/pitta", title: "Pitta Dosha Guide: The Fire Type, Explained", description: "What Pitta dosha is, how it shows up, and practical cooling foods, herbs and daily habits to bring it back into balance.", label: "Pitta", date: "2026-11-01" },
  { slug: "kapha", path: "/kapha", title: "Kapha Dosha Guide: The Earth and Water Type, Explained", description: "What Kapha dosha is, how it shows up, and the warming foods, movement and herbs that lift it when it feels heavy.", label: "Kapha", date: "2026-11-01" },
  { slug: "dosha-diets", path: "/dosha-diets", title: "Dosha Diet Plans: Vata, Pitta and Kapha Nutrition Guide", description: "How to eat for your dosha: diet guides for Vata, Pitta and Kapha, the principles that apply to every type, and how to start.", label: "Dosha diets", date: "2026-11-01" },
  { slug: "kit", path: "/kit", title: "The Dosha Kit: Your 7-Day Ayurvedic Reset", description: "A 7-day plan written for your dosha: meals, a shopping list, short movement sessions and a daily routine card.", label: "The Dosha Kit", date: "2026-12-11" },
]

const notOnFeeds = new Set(["kit"])

// The second pin for a page: a different image and title, scheduled in the
// bulk-upload sheet. Titles must not repeat any page title (checked below).
export const secondPins: Record<string, string> = {
  quiz: "What's Your Dosha? Take the Free Quiz (3 Minutes, No Email)",
  "ayurvedic-winter-routine": "Ayurvedic Winter Routine: Stay Warm and Steady Until Spring",
  "best-ayurvedic-tea-sleep": "Best Ayurvedic Tea for Sleep, by Dosha",
  "best-tea-for-bloating": "Best Tea for Bloating: Ayurvedic Teas by Dosha",
  "ayurvedic-morning-routine": "Ayurvedic Morning Routine, Step by Step",
  "vata-diet-plan": "Vata Diet Plan: Foods to Favor and What to Avoid",
  kit: "The Dosha Kit: a 7-Day Ayurvedic Reset for Your Type",
  "best-tea-for-vata": "Warming Teas for Vata: What to Drink Morning, Afternoon and Night",
  "ayurveda-for-immunity": "Ayurveda for Winter Immunity: How to Build Ojas",
  "vata-kapha-dosha": "Vata Kapha Dosha: Staying Warm When Both Your Doshas Run Cold",
  "kapha-foods-to-avoid": "Kapha Foods to Avoid When You Feel Heavy and Sluggish",
  "kapha-morning-routine": "Kapha Morning Routine: How to Wake Up Without the Grogginess",
  "ayurvedic-tea-guide": "Ayurvedic Tea by Dosha: The Best Teas for Vata, Pitta and Kapha",
  "signs-of-vata-imbalance": "Is Your Vata Out of Balance? The Signs to Look For",
}

function toPlain(s: string) {
  return s.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim()
}

function isoDate(d: string) {
  const t = new Date(d).getTime()
  return Number.isNaN(t) ? "2026-01-01" : new Date(t).toISOString().slice(0, 10)
}

let cache: PinPage[] | null = null
export function getPinPages(): PinPage[] {
  if (cache) return cache
  const posts: PinPage[] = getAllPosts()
    .filter((p) => !isNoindexSlug(p.slug))
    .map((p) => ({
      slug: p.slug,
      path: `/blog/${p.slug}`,
      title: p.title,
      description: toPlain(p.seoDescription || p.excerpt || p.dek || "").slice(0, 480),
      label: p.category === "article" ? "Ayurveda" : p.category,
      date: isoDate(p.date),
      board: boards.find((b) => b.test(p.slug, String(p.category)))?.slug ?? null,
    }))
  const statics: PinPage[] = staticPages.map((p) => ({
    ...p,
    board: notOnFeeds.has(p.slug) ? null : boards.find((b) => b.test(p.slug, ""))?.slug ?? null,
  }))
  const all = [...statics, ...posts]
  const slugs = new Set<string>()
  const titles = new Set(all.map((p) => p.title.toLowerCase()))
  for (const p of all) {
    if (slugs.has(p.slug)) throw new Error(`Two pages share the pin slug "${p.slug}"`)
    slugs.add(p.slug)
  }
  const second = new Set<string>()
  for (const [slug, title] of Object.entries(secondPins)) {
    if (!slugs.has(slug)) throw new Error(`secondPins names "${slug}", which is not a pinnable page`)
    if (title.length > 100) throw new Error(`Pin title over 100 characters: ${title}`)
    const t = title.toLowerCase()
    if (titles.has(t) || second.has(t)) throw new Error(`Pin title repeats another pin: ${title}`)
    second.add(t)
  }
  cache = all
  return all
}

export const pinImageUrl = (slug: string, second = false) => `${SITE}/pins/${slug}${second ? "-2" : ""}.png`
