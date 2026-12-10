export const NOINDEX_SLUGS: ReadonlySet<string> = new Set([
  "ayurveda-for-pcos",
  "ayurveda-for-endometriosis",
  "ayurveda-for-depression",
  "ayurveda-for-fertility",
  "ayurveda-for-arthritis",
  "ayurveda-for-heart-health",
  "ayurveda-blood-sugar",
  "ayurveda-for-ibs",
  "perimenopause-ayurveda",
  "ayurveda-liver-health",
  "leaky-gut-ayurveda",
  "ayurveda-and-sex",
  "ayurveda-for-eczema",
  "thyroid-metabolism",
  "chronic-pain-management",
  "ayurveda-for-grief",
])

export function isNoindexSlug(slug: string): boolean {
  return NOINDEX_SLUGS.has(slug)
}
