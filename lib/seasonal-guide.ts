// A short guide for the current season, by dominant dosha. It is the bonus in
// the quiz's "email me my result" offer: it is not shown on the results page,
// so the email gives something the visitor doesn't already have on screen.
// Seasons follow the Northern Hemisphere calendar (DoshaFlow sells in the US).

import type { DoshaKey } from "@/lib/dosha-plan"

export type Season = "winter" | "spring" | "summer" | "fall"

export const SEASON_LABELS: Record<Season, string> = {
  winter: "winter",
  spring: "spring",
  summer: "summer",
  fall: "fall",
}

export function seasonFor(date: Date): Season {
  const month = date.getMonth() // 0 = January
  if (month === 11 || month <= 1) return "winter"
  if (month <= 4) return "spring"
  if (month <= 7) return "summer"
  return "fall"
}

export const SEASONAL_GUIDE: Record<Season, Record<DoshaKey, string[]>> = {
  winter: {
    V: [
      "Cold, dry winter air adds to Vata, so favor warm, moist food: soups, stews, cooked grains and a little ghee.",
      "Keep your head, neck and feet warm when you go out, and skip iced drinks.",
      "A few minutes of warm oil massage before a shower helps against dry winter skin.",
      "Holidays scramble routines, so protect a steady bedtime and regular meals first.",
    ],
    P: [
      "Winter tends to suit Pitta, which makes it a good season to build a routine you can keep.",
      "Your strong appetite handles heartier winter food, but go easy on chili, alcohol and fried food at holiday parties.",
      "Indoor heating is hot and dry, so keep water nearby and the bedroom cool at night.",
      "Pick one New Year goal rather than a punishing list, and schedule rest into it.",
    ],
    K: [
      "Heaviness and low motivation tend to build for Kapha through late winter, so start moving early in the day.",
      "Get outside every morning, even for ten minutes, and keep daytime naps short.",
      "Favor warm, light, spiced meals and go easy on dairy, sweets and big holiday dinners.",
      "Plan something new or social each week so the dark months don't settle into a rut.",
    ],
  },
  spring: {
    V: [
      "Spring weather swings between warm and cold, so dress in layers and keep meals warm.",
      "Keep the steady routine you built in winter as days get busier.",
      "Add lighter cooked greens, but keep some warmth and oil in every meal.",
      "Windy days can leave Vata scattered, so build in a few quiet minutes.",
    ],
    P: [
      "Spring is a good time to get outside before the heat of summer arrives.",
      "Add more fresh greens and bitter vegetables as the season warms.",
      "Watch for pushing too hard as energy picks up, and keep one evening a week free.",
      "Start shifting workouts to cooler parts of the day.",
    ],
    K: [
      "Spring is traditionally Kapha's season, when heaviness and congestion are most common.",
      "Make this your most active season: brisk walks, new classes, more time outdoors.",
      "Lighten meals with bitter greens, beans and warming spices, and cut back on dairy and sweets.",
      "Wake a little earlier and avoid sleeping in, even on weekends.",
    ],
  },
  summer: {
    V: [
      "Summer warmth usually suits Vata, so it's a good time to enjoy more activity.",
      "Stay well hydrated, since heat and travel can still leave you depleted.",
      "Keep regular meals even when long days pull your schedule around.",
      "Late nights are tempting in summer, but a steady bedtime keeps you grounded.",
    ],
    P: [
      "Summer heat adds to Pitta, so this is the season to cool down on purpose.",
      "Favor cooling foods such as cucumber, melon, leafy greens and coconut, and ease off chili and alcohol.",
      "Exercise in the morning or evening, not at midday, and spend time near water or shade.",
      "Notice when heat turns into irritability, and take a real break.",
    ],
    K: [
      "Summer usually suits Kapha, so use the energy to build an exercise habit.",
      "Keep meals light and fresh, and don't let cold sweets and drinks take over.",
      "Long days are a good time to try a new activity or class.",
      "Keep your wake time steady even when evenings run late.",
    ],
  },
  fall: {
    V: [
      "Fall is traditionally Vata's season: cool, dry, windy and changeable.",
      "Shift back to warm, cooked, slightly oily meals and warm drinks.",
      "Set your daily routine now, before the holidays: same wake time, same meal times.",
      "Keep warm in the wind, and slow down when you notice yourself rushing.",
    ],
    P: [
      "Fall is a good season for Pitta to release the heat built up over summer.",
      "Ease back into warmer food gradually, keeping plenty of vegetables.",
      "Use the slower season to rest before the year-end rush.",
      "Keep competitive projects in check and plan downtime on purpose.",
    ],
    K: [
      "Fall tends to be easier for Kapha, so it's a good time to set habits for winter.",
      "Start a morning movement routine now, while the weather is still mild.",
      "Favor warm, spiced, lighter meals as comfort-food season begins.",
      "Plan social or new activities into the calendar ahead of the darker months.",
    ],
  },
}

export function seasonalGuide(dominant: DoshaKey, date: Date = new Date()) {
  const season = seasonFor(date)
  return { season, label: SEASON_LABELS[season], tips: SEASONAL_GUIDE[season][dominant] }
}
