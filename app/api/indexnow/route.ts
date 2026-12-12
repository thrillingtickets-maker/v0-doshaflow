import { NextResponse, type NextRequest } from "next/server"
import { INDEXNOW_HOST, submitToIndexNow } from "@/lib/indexnow"

// Daily Vercel cron (vercel.json). Reads the live sitemap and sends IndexNow
// every page whose <lastmod> is yesterday or today (UTC), so each change is
// sent at least once whatever time of day it was deployed. lastmod comes from
// lib/post-lastmod.ts and lib/static-lastmod.ts, so a page is only sent when
// its real content changed.
//
// Vercel sends "Authorization: Bearer $CRON_SECRET" with cron requests. Without
// that project setting the route does nothing, so it can't be used by others
// to spam the search engines.
export const dynamic = "force-dynamic"

export async function GET(request: NextRequest) {
  const cronSecret = process.env.CRON_SECRET
  if (!cronSecret || request.headers.get("authorization") !== `Bearer ${cronSecret}`) {
    return new NextResponse("Unauthorized", { status: 401 })
  }
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") {
    return NextResponse.json({ skipped: "not production" })
  }

  const sitemap = await fetch(`https://${INDEXNOW_HOST}/sitemap.xml`, { cache: "no-store" })
  if (!sitemap.ok) {
    return NextResponse.json({ error: `sitemap ${sitemap.status}` }, { status: 502 })
  }
  const xml = await sitemap.text()

  const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().slice(0, 10)
  const changed: string[] = []
  for (const block of xml.match(/<url>[\s\S]*?<\/url>/g) ?? []) {
    const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1]?.trim()
    const lastmod = block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1]?.trim()
    if (loc && lastmod && lastmod.slice(0, 10) >= since) changed.push(loc)
  }

  if (changed.length === 0) {
    return NextResponse.json({ since, submitted: 0 })
  }
  const status = await submitToIndexNow(changed)
  return NextResponse.json({ since, submitted: changed.length, indexNowStatus: status, urls: changed })
}
