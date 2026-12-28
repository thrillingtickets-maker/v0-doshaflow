import { getAllPosts } from "@/lib/posts"
import { isNoindexSlug } from "@/lib/seo"

// Pinterest: one RSS feed per board, so each new article pins itself to the
// right board, plus a 1000x1500 pin image for every page that can be pinned.
//   Feeds:  /pinterest/<board slug>.xml   (connect each in Pinterest: Settings > Bulk create Pins > Auto-publish)
//   Images: /pins/<slug>.png              (title on the image; used by the feeds)
//           /pins/<slug>-2.png            (a second design with a different title, for the bulk-upload sheet)
//           /pins/<slug>-3.png            (a photo with a short headline, for the bulk-upload sheet; see photoPins)
// The main image (/pins/<slug>.png) is also a photo design, using its board's photos.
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

// Photos for pin images. All are from Unsplash, free under the Unsplash License
// (https://unsplash.com/license): commercial use allowed, no attribution required.
// Credits are kept here anyway. Each url is the photo's own images.unsplash.com address.
export type PinPhoto = { url: string; credit: string; page: string }
export const pinPhotos = {
  teaLeaves: { url: "https://images.unsplash.com/photo-1567922045116-2a00fae2ed03", credit: "Aniketh Kanukurthi", page: "https://unsplash.com/photos/Qaor6nxikUM" },
  teaCandles: { url: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9", credit: "Svitlana", page: "https://unsplash.com/photos/eXw6CPGWwcg" },
  spiceSpoons: { url: "https://images.unsplash.com/photo-1563822249548-9a72b6353cd1", credit: "Alice Pasqual", page: "https://unsplash.com/photos/59Kh3TAajg0" },
  teaSunlight: { url: "https://images.unsplash.com/photo-1615227875116-ae28a77814fb", credit: "Luke Oslizlo", page: "https://unsplash.com/photos/eCo4KaFd_jQ" },
  soup: { url: "https://images.unsplash.com/photo-1605909388460-74ec8b204127", credit: "Jezebel Rose", page: "https://unsplash.com/photos/KGw62KtHzxA" },
} satisfies Record<string, PinPhoto>
export type PhotoKey = keyof typeof pinPhotos

// Photos used for each board's main pin images, picked by page so neighbours differ.
export const boardPhotos: Record<string, PhotoKey[]> = {
  "ayurvedic-winter-wellness": ["teaCandles", "soup"],
  "dosha-diet-plans": ["soup", "spiceSpoons"],
  "ayurvedic-tea-guides": ["teaLeaves", "teaSunlight", "teaCandles"],
  "ayurvedic-morning-and-evening-routines": ["teaSunlight", "teaCandles"],
  "know-your-dosha": ["spiceSpoons", "teaLeaves"],
}
export const defaultPhotos: PhotoKey[] = ["teaLeaves", "spiceSpoons"]

// Photo pins for the bulk-upload sheet (/pins/<slug>-3.png): a short headline of
// 4 to 6 words on the image (the full pin title goes in the sheet), one photo and
// one of three layouts (0: text at the bottom, 1: colour band on top, 2: card).
export type PhotoPin = { headline: string; photo: PhotoKey; layout: 0 | 1 | 2 }
export const photoPins: Record<string, PhotoPin> = {
  quiz: { headline: "Find Your Dosha in 3 Minutes", photo: "spiceSpoons", layout: 0 },
  "best-tea-for-vata": { headline: "Warming Teas for Vata", photo: "teaCandles", layout: 1 },
  "ayurveda-for-immunity": { headline: "Winter Wellness, the Ayurvedic Way", photo: "soup", layout: 2 },
  "vata-kapha-dosha": { headline: "When Vata and Kapha Run Cold", photo: "teaLeaves", layout: 0 },
  "kapha-foods-to-avoid": { headline: "Kapha Foods to Skip", photo: "spiceSpoons", layout: 1 },
  "kapha-morning-routine": { headline: "Wake Up Without the Kapha Fog", photo: "teaSunlight", layout: 2 },
  "ayurvedic-tea-guide": { headline: "The Right Tea for Your Dosha", photo: "teaLeaves", layout: 1 },
  "signs-of-vata-imbalance": { headline: "Signs Your Vata Is Off", photo: "teaCandles", layout: 0 },
  "pitta-diet-plan": { headline: "Cooling Foods for Pitta", photo: "soup", layout: 1 },
  "best-ayurvedic-tea-digestion": { headline: "Teas That Settle Digestion", photo: "teaSunlight", layout: 0 },
  // Added Dec 28 for the Dec 29 to Jan 6 sheet.
  "best-tea-for-pitta": { headline: "Cooling Teas for Pitta Heat", photo: "teaLeaves", layout: 2 },
  "signs-of-kapha-imbalance": { headline: "Signs Your Kapha Is Too Heavy", photo: "teaSunlight", layout: 1 },
  "vata-foods-to-avoid": { headline: "Foods That Unsettle Vata", photo: "teaCandles", layout: 0 },
  "pitta-foods-to-avoid": { headline: "Foods That Fuel Pitta Heat", photo: "spiceSpoons", layout: 0 },
}

// Pins made from Alex's own photos from his Ayurvedic retreat in Bengaluru, for the
// bulk-upload sheet: /pins/<id>.png. Each photo is a JPEG copy of one already shown
// on the site (public/images/retreat), kept in public/pins/photos/<photo>.jpg because
// the image renderer can't read WebP. "page" is the pinnable page the pin links to.
// Ids start with "retreat-pin-" so they never clash with a page's own pin file.
export type RetreatPin = { headline: string; photo: string; page: string; layout: 0 | 1 }
export const retreatPins: Record<string, RetreatPin> = {
  "retreat-pin-shirodhara": { headline: "What Shirodhara Really Feels Like", photo: "shirodhara", page: "retreat-day-3", layout: 0 },
  "retreat-pin-steam-box": { headline: "Inside an Ayurvedic Steam Box", photo: "herbal-steam-box", page: "retreat-day-8", layout: 0 },
  "retreat-pin-kizhi": { headline: "Kizhi: The Hot Herbal Bundle Massage", photo: "kizhi-bundles", page: "retreat-day-7", layout: 0 },
  "retreat-pin-masala-dabba": { headline: "The Spices in an Ayurvedic Kitchen", photo: "masala-dabba", page: "ayurvedic-herbs-guide", layout: 1 },
  "retreat-pin-clay-pot": { headline: "Why Ayurveda Cooks in Clay Pots", photo: "okra-clay-pot", page: "ayurvedic-cooking-class", layout: 1 },
  "retreat-pin-prep-tray": { headline: "A 7-Day Ayurvedic Reset for Your Dosha", photo: "cooking-prep-tray", page: "kit", layout: 0 },
  "retreat-pin-sattvic-dinner": { headline: "What a Sattvic Dinner Looks Like", photo: "sattvic-dinner", page: "sattvic-diet", layout: 1 },
  "retreat-pin-lunch-plate": { headline: "What I Ate at an Ayurvedic Retreat", photo: "retreat-lunch-plate", page: "retreat-day-5", layout: 1 },
  "retreat-pin-dosa": { headline: "An Ayurvedic Retreat Breakfast in India", photo: "dosa-breakfast", page: "retreat-day-4", layout: 0 },
  "retreat-pin-dal-rice": { headline: "Which Foods Suit Your Dosha?", photo: "dal-rice-dinner", page: "quiz", layout: 1 },
  // Added Dec 25 after the shirodhara, steam box and kizhi pins were posted by hand.
  "retreat-pin-tomato-plate": { headline: "A Light Ayurvedic Retreat Dinner", photo: "tomato-dinner-plate", page: "retreat-day-7", layout: 1 },
  "retreat-pin-spice-tray": { headline: "Inside an Ayurvedic Cooking Class", photo: "cooking-class-spice-tray", page: "retreat-day-8", layout: 0 },
  "retreat-pin-dinner-buffet": { headline: "Dinner at an Ayurvedic Retreat", photo: "retreat-dinner-buffet", page: "retreat-day-3", layout: 1 },
  // Added Dec 28 for the Dec 29 to Jan 6 sheet (photos cropped from public/images/retreat).
  "retreat-pin-bitter-gourd": { headline: "Light, Bitter Foods That Lift Kapha", photo: "bitter-gourd-red-cheera", page: "kapha-diet-plan", layout: 1 },
  "retreat-pin-lotus-pond": { headline: "Signs Your Pitta Is Running Hot", photo: "lotus-pond-window-seat", page: "signs-of-pitta-imbalance", layout: 0 },
  "retreat-pin-walkway": { headline: "The Three Doshas, Explained Simply", photo: "covered-walkway", page: "vata-pitta-kapha-explained", layout: 0 },
}

// Picks a page's main-image photo and layout from its slug, so they stay the same between builds.
export function mainPhotoFor(page: { slug: string; board: string | null }): { photo: PhotoKey; layout: 0 | 1 | 2 } {
  let h = 0
  for (const c of page.slug) h = (h * 31 + c.charCodeAt(0)) >>> 0
  const list = (page.board && boardPhotos[page.board]) || defaultPhotos
  return { photo: list[h % list.length], layout: (h % 3) as 0 | 1 | 2 }
}

export const photoUrl = (key: PhotoKey, w: number, h: number) =>
  `${pinPhotos[key].url}?w=${w}&h=${h}&fit=crop&crop=entropy&fm=jpg&q=75`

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
  for (const [slug, pin] of Object.entries(photoPins)) {
    if (!slugs.has(slug)) throw new Error(`photoPins names "${slug}", which is not a pinnable page`)
    const words = pin.headline.trim().split(/\s+/).length
    if (words < 3 || words > 7) throw new Error(`Photo pin headline should be 3 to 7 words: ${pin.headline}`)
  }
  for (const [id, pin] of Object.entries(retreatPins)) {
    if (!id.startsWith("retreat-pin-") || slugs.has(id)) throw new Error(`retreatPins id "${id}" must start with "retreat-pin-" and not be a page slug`)
    if (!slugs.has(pin.page)) throw new Error(`retreatPins "${id}" links to "${pin.page}", which is not a pinnable page`)
    if (!/^[a-z0-9-]+$/.test(pin.photo)) throw new Error(`retreatPins "${id}" has a bad photo name: ${pin.photo}`)
    const words = pin.headline.trim().split(/\s+/).length
    if (words < 3 || words > 7) throw new Error(`Photo pin headline should be 3 to 7 words: ${pin.headline}`)
  }
  cache = all
  return all
}

export const pinImageUrl = (slug: string, second = false) => `${SITE}/pins/${slug}${second ? "-2" : ""}.png`
export const photoPinImageUrl = (slug: string) => `${SITE}/pins/${slug}-3.png`
export const retreatPinImageUrl = (id: string) => `${SITE}/pins/${id}.png`
