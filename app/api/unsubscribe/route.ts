import { Resend } from "resend"
import { verifyUnsubscribe } from "@/lib/unsubscribe"
import { escapeHtml } from "@/lib/plan-email"

// GET shows a confirm button (mail scanners open links, so GET changes nothing).
// POST unsubscribes: from the email form, or Gmail/Apple one-click
// (List-Unsubscribe-Post), which posts to the same URL.

function page(title: string, body: string, status = 200) {
  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><meta name="robots" content="noindex" /><title>${escapeHtml(title)} | DoshaFlow</title></head>
<body style="margin:0;background:#f5f0e8;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:#2c2218;">
<div style="max-width:480px;margin:64px auto;padding:32px 24px;background:#fff;border-radius:16px;text-align:center;">
<p style="font-weight:800;font-size:20px;margin:0 0 16px;">DoshaFlow</p>${body}
<p style="margin:24px 0 0;"><a href="https://www.doshaflow.com/" style="color:#7a5c3e;">Back to DoshaFlow</a></p></div></body></html>`
  return new Response(html, { status, headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex" } })
}

const invalid = () =>
  page("Link not valid", `<p style="line-height:1.6;">This unsubscribe link isn't valid. Reply to any DoshaFlow email and we'll remove you by hand.</p>`, 400)

export async function GET(request: Request) {
  const url = new URL(request.url)
  const req = verifyUnsubscribe(url.searchParams)
  if (!req) return invalid()
  return page(
    "Unsubscribe",
    `<p style="line-height:1.6;margin:0 0 20px;">Stop DoshaFlow emails to <strong>${escapeHtml(req.email)}</strong>?</p>
<form method="post" action="${escapeHtml(url.pathname + url.search)}"><button type="submit" style="background:#3d2e1e;color:#fff;border:0;border-radius:999px;padding:12px 24px;font-size:15px;font-weight:700;cursor:pointer;">Unsubscribe</button></form>`,
  )
}

export async function POST(request: Request) {
  const req = verifyUnsubscribe(new URL(request.url).searchParams)
  if (!req) return invalid()
  const masked = `${req.email.slice(0, 1)}***@${req.email.split("@")[1]}`

  let followupCancelled: boolean | null = null
  if (req.followupId && process.env.RESEND_API_KEY) {
    try {
      const { error } = await new Resend(process.env.RESEND_API_KEY).emails.cancel(req.followupId)
      followupCancelled = !error
    } catch {
      followupCancelled = false
    }
  }

  let kitOk = false
  try {
    const response = await fetch("https://api.convertkit.com/v3/unsubscribe", {
      method: "PUT",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ api_secret: process.env.KIT_API_SECRET, email: req.email }),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    })
    // 404 means Kit has no subscriber with this address, which is fine.
    kitOk = response.ok || response.status === 404
  } catch {
    kitOk = false
  }
  console.log(JSON.stringify({ scope: "unsubscribe", email: masked, followupCancelled, kitOk }))

  if (!kitOk) {
    return page(
      "Try again",
      `<p style="line-height:1.6;">We couldn't finish unsubscribing you just now. Please try the link again in a few minutes, or reply to any DoshaFlow email and we'll remove you by hand.</p>`,
      502,
    )
  }
  return page("Unsubscribed", `<p style="line-height:1.6;">You're unsubscribed. You won't get more DoshaFlow emails at ${escapeHtml(req.email)}.</p>`)
}
