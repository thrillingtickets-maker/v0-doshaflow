# DoshaFlow SEO state (as of October 2, 2026)

Read this before changing robots.txt, the sitemap, redirects, post slugs, or noindex rules.

## Do not change without a specific, measured reason
- public/robots.txt must stay exactly:
  User-agent: *
  Allow: /
  Sitemap: https://www.doshaflow.com/sitemap.xml
  Never add "Disallow: /_next/" or "Disallow: /*?dpl=". Next.js loads the site's CSS and fonts from URLs ending in ?dpl=<deployment id>, so either rule blocks Google from CSS, JS or fonts and breaks rendering. The ?dpl= rule was removed on 2026-11-16 for this reason. This file flipped four times in late September; every change forces Google to re-evaluate the site.
- Non-production hosts (e.g. *.vercel.app previews) get an X-Robots-Tag: noindex header from next.config.js. Keep it.
- lib/seo.ts NOINDEX_SLUGS lists 18 medical-condition posts that are deliberately noindexed and excluded from the sitemap. Don't remove entries without a decision from the owner.

## Redirect rules (next.config.js)
- About 133 permanent redirects exist (December 2026). Never create a chain (A -> B -> C) or a loop. When adding a redirect, check whether the destination is itself a redirect source.
- Never point a redirect at a post listed in lib/seo.ts NOINDEX_SLUGS. Send it to the closest indexed post instead.
- Never leave a live post whose slug is also a redirect source; the redirect wins and the post becomes unreachable.
- When removing or merging a post, delete it from lib/posts.ts, add a permanent redirect to the best surviving page, and update every internal link to point straight at the final URL.
- The alcohol article lives at /blog/ayurveda-alcohol; /blog/alcohol-ayurveda redirects to it. Leave this as is.
- Before deleting any post, add its redirect in the same PR. In October 2026, 17 previously deleted posts were found returning 404 with no redirect and had to be fixed afterwards.

## Content rules
- Prefer expanding weak articles in place (same slug) over creating new posts or new URLs.
- Four articles render from hardcoded routes and ignore lib/posts.ts content: why-you-wake-up-at-3am, dopamine-detox-vs-ayurveda, shatavari-benefits, stress-hair-loss-ayurveda. Edit their page.tsx files instead.
- Sources live in lib/article-sources.ts. Only add sources verified against PubMed/DOI. Never fabricate a citation.
- After any change to a post's article text, re-run scripts/generate-post-lastmod.mjs so the sitemap's lastmod reflects it.

## History
- Late Sept 2026: Google Search Console showed about 152 "Crawled - currently not indexed" pages and indexed pages falling from about 225 (July) to about 100. Response: removed 42 one-sentence stub posts, merged duplicate hub posts and topic clusters, removed duplicate journal pages, fixed sitemap lastmod dates, expanded thin posts in place.
- Nov 2026: merged why-am-i-always-tired, why-am-i-always-exhausted and ayurveda-for-energy into why-you-feel-tired-all-the-time, and vata-nervous-system-running-on-empty into signs-of-vata-imbalance, based on Search Console data showing zero or near-zero impressions.
- 2026-11-30: merged ayurvedic-gut-healing into ayurvedic-gut-health, traveling-ayurvedic-way into ayurveda-for-travel, and vata/pitta/kapha-pacifying-foods into the matching vata/pitta/kapha-diet-plan (308 redirects; the older traveling-the-ayurvedic-way and vata-winter-grounding redirects now point straight at the kept pages).

- 2026-12-10: merged 10 duplicate posts into 8 (PR #721); noindexed ayurveda-for-grief (PR #722).
- 2026-12-11: repointed 13 redirects that led to noindexed posts so they land on the closest indexed post. Then started a URL freeze (below).
- 2026-12-15: owner-approved exception to the freeze, one batch only. Search Console showed about 119 unindexed /blog URLs. Merged 14 overlapping posts into 12 kept posts (pitta-anger-sleep, why-men-burn-out, overstimulation-ayurveda, ayurveda-overthinking, ayurveda-for-focus, how-to-take-ashwagandha, ayurveda-cold-smoothies, ayurveda-hormones-women, immune-system-ojas, ayurveda-for-longevity, kapha-weight-loss-guide, quiet-health-habits, ayurveda-circadian-rhythm, ayurveda-for-athletes), moving their unique sections into the kept page and adding 14 permanent redirects. Repointed 7 older redirects that led to those posts so none chain. No other URL changes.
- 2026-12-15: replaced the v0 placeholder favicon and app icons with the DoshaFlow logo, added favicon.ico and a web manifest, and shortened two meta descriptions over 160 characters. Rampify's 7 canonical mismatches and the retreat-journal schema warning are stale: every one of those URLs already redirects to a kept page, so they clear as Google and Rampify recrawl. No URL changes.

- 2026-12-19: halved the site-wide stylesheet that every page waits for (Rampify's render-blocking and request-chain findings). Deleted 48 component files nothing imported (unused shadcn/ui parts, theme-provider, waitlist-modal, continue-journey, evidence-badge component; the .evidence-badge CSS in globals.css stays) and told Tailwind to skip docs/, scripts/ and reference files. No URL changes. The other Rampify findings had no code cause: Next.js's own polyfills and runtime (legacy and unused JS), Rampify's own tracker.js (minify), and indexing or canonical warnings on URLs that already redirect or are deliberately noindexed.

- 2027-01-02: Rampify's "Crawled - currently not indexed" list (48 URLs) was checked against next.config.js: 42 are old URLs that already redirect, so only 6 are live posts. Search Console showed 40 live posts with zero impressions in 90 days, including all 14 retreat days. Started improving live posts in place, retreat first: /journal became a real guide to the 14-day journal (treatments explained, day-by-day summaries, FAQ schema), each retreat day got a "Day N of 14" box and previous/next links (lib/retreat-days.ts, components/retreat-day-nav.tsx), and Days 4 and 5 got the same "try this at home" links as Days 3, 7 and 8. Days 10 and 11 text left untouched (personal entries). No URL changes. When asking Search Console to index pages, send only live URLs, never redirect sources.

- 2027-01-02 (batch 2): made overlapping zero-impression posts distinct instead of merging (freeze). high-cortisol-symptoms is now the signs-and-testing page (dosha patterns, Cushing signs and tests from MedlinePlus); how-to-reduce-cortisol-naturally is the how-to; adrenal-fatigue-ayurveda covers whether it is real. ayurveda-for-insomnia covers falling asleep (plus CBT-I, ACP 2016), how-to-fix-sleep-schedule covers timing, why-you-wake-up-at-3am covers night waking. Added short answers, FAQ schema and cross-links to these plus why-you-feel-tired-all-the-time, signs-of-kapha-imbalance, ayurveda-ice-water, ayurveda-hormones-symptoms and ayurveda-coffee; removed unsupported claims (a cardamom 40% cortisol figure, "not placebo", "reliably restores"). No URL changes.
- 2027-01-02 (batch 3): accuracy and depth pass on nine thin posts with zero impressions (ayurvedic-spring-cleanse, ayurveda-for-headaches, ayurveda-inflammation, sattvic-diet, tongue-scraping-benefits, pranayama-for-anxiety, ayurveda-vs-western-medicine, doshas-and-relationships, plus sources). Removed unsupported medical claims (colds and allergies as cleansing, headaches that resolve in 1-2 hours, curcumin and NF-kB, left and right vagal branches, "Western medicine is terrible at prevention"), added red-flag sections, short answers and FAQ schema. YMYL pages need safety notes and verified sources (lib/article-sources.ts). No URL changes.
- 2027-01-02 (batch 4): picked pages Google already shows at positions 60-90 (Search Console, 90 days) instead of zero-impression posts: kapha-diet-plan, vata-diet-plan, pitta-diet-plan and ayurvedic-tea-guide. Added short answers, full food-list tables by food group, a Vata 7-day plan and meal ideas, an honest Kapha weight-loss section with a thyroid note (MedlinePlus), tea quick picks by dosha (CCF as tridosha tea) and accurate brewing (steep leaves, simmer roots and seeds). Triphala, anxiety-tea and vata-tea pages checked and left as they were. Site average position is about 59, so links from other sites matter more now than further rewrites. No URL changes.

## URL freeze: December 11, 2026 to February 5, 2027
No new URLs, slug changes, merges, deletions, new redirects or robots.txt edits during this window, so Google can re-evaluate a stable site. Improving existing posts in place (same slug) is fine and encouraged. Only break the freeze for a real error, such as a page returning 404 or 500.

The Dec 15, 2026 merge batch above was the one approved exception. Nothing else changes a URL until February 5, 2027.

## Pending (owner decides timing)
- About 30 meta descriptions are over 160 characters; fix them in the same batch.
- Improve existing posts selectively, prioritizing pages with Search Console impressions or clear search intent. Word count is not the goal: expand a page only when the topic deserves a standalone page and the expansion adds real value; otherwise merge, redirect, or leave it concise. Personal journal entries can stay short.
- Recheck Search Console around October 14-21, 2026 for early signs of recrawling and reindexing. Improvement is not guaranteed in that window. Use Validate fix when the underlying issue has been addressed, not based on counts alone. No structural changes before then.
- Review the 18 noindexed medical-condition posts individually using Search Console data. Some may be rewritten to the evidence standard and re-indexed; others merged or removed. The blanket noindex is a temporary measure, not permanent policy.
