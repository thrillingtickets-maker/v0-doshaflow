import { getAllPosts } from "@/lib/posts"
import { isNoindexSlug } from "@/lib/seo"

// A plain-text map of the site for AI assistants, following the llms.txt
// convention (llmstxt.org). Built from lib/posts.ts, so new posts appear
// automatically; noindexed posts are left out, matching the sitemap.
// This is a text file for AI tools, not a page: it isn't in the sitemap.
export const dynamic = "force-static"

const SITE = "https://www.doshaflow.com"

function oneLine(s: string) {
  return s.replace(/\s+/g, " ").trim()
}

export function GET() {
  const posts = getAllPosts().filter((p) => !isNoindexSlug(p.slug))
  const lines: string[] = [
    "# DoshaFlow",
    "",
    "> Plain-spoken Ayurveda for modern life: a free dosha quiz, dosha guides for Vata, Pitta and Kapha, and articles on Ayurvedic tea, herbs, food and daily routine.",
    "",
    "DoshaFlow is an Ayurvedic herbal tea brand and blog founded by Alex Osborne. Articles are educational wellness information, not medical advice.",
    "",
    "## Start here",
    "",
    `- [Free dosha quiz](${SITE}/quiz): a 3-minute quiz to find your dominant dosha, no email required to start`,
    `- [Start here](${SITE}/start-here): a guided starting point if you feel exhausted, anxious or burned out`,
    `- [Vata guide](${SITE}/vata): the Vata dosha, its signs and how to balance it`,
    `- [Pitta guide](${SITE}/pitta): the Pitta dosha, its signs and how to balance it`,
    `- [Kapha guide](${SITE}/kapha): the Kapha dosha, its signs and how to balance it`,
    `- [Dosha diets](${SITE}/dosha-diets): eating for each dosha and dual types`,
    `- [Dosha Kit](${SITE}/kit): a paid 7-day plan for each dosha, as a PDF`,
    `- [FAQ](${SITE}/faq): common questions about Ayurveda and DoshaFlow`,
    "",
    "## Articles",
    "",
  ]
  for (const p of posts) {
    lines.push(`- [${oneLine(p.title)}](${SITE}/blog/${p.slug}): ${oneLine(p.excerpt)}`)
  }
  lines.push(
    "",
    "## About",
    "",
    `- [Founder](${SITE}/founder): who runs DoshaFlow`,
    `- [Transparency](${SITE}/transparency): methodology, evidence sources, content review and AI use`,
    "",
  )
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  })
}
