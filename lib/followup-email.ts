// The one follow-up email a quiz taker gets, three days after asking for their
// starter plan. Scheduled in Resend by /api/subscribe. It only goes out when
// DOSHAFLOW_MAILING_ADDRESS is set, because a sales email has to carry the
// sender's postal address (CAN-SPAM).

import { results } from "@/lib/dosha-quiz-data"
import { DOSHA_RESULT_LABELS, type DoshaResultType } from "@/lib/dosha-result"
import { escapeHtml } from "@/lib/plan-email"

const SITE = "https://www.doshaflow.com"
export const FOLLOWUP_DELAY_DAYS = 3

export function followupMailingAddress() {
  return process.env.DOSHAFLOW_MAILING_ADDRESS?.trim() || ""
}

// One line per result about what the kit adds beyond the free plan.
const KIT_LINE: Record<DoshaResultType, string> = {
  V: "For a Vata pattern, the kit's warm, regular meals and evening wind-down are where most people feel the difference first.",
  P: "For a Pitta pattern, the kit's cooling meals and lower-intensity movement days are where most people feel the difference first.",
  K: "For a Kapha pattern, the kit's lighter meals and energizing morning sessions are where most people feel the difference first.",
  VP: "For a Vata-Pitta pattern, start with the Vata guide's regular meals and use the Pitta notes on cooling foods when things run hot.",
  VK: "For a Vata-Kapha pattern, start with warm, light meals from both guides and the combining-doshas page at the end of each.",
  PK: "For a Pitta-Kapha pattern, start with the lighter, cooling meals from both guides and the combining-doshas page at the end of each.",
  T: "With a balanced, tridoshic result, use the guide for whichever dosha feels strongest this season, and switch as the seasons change.",
}

export function buildFollowupEmail(params: { resultType: DoshaResultType; unsubscribeUrl: string; mailingAddress: string }) {
  const { resultType, unsubscribeUrl, mailingAddress } = params
  const copy = results[resultType]
  const label = DOSHA_RESULT_LABELS[resultType]
  const color = copy.kitColor
  const kitUrl = `${SITE}/kit?utm_source=followup_email&utm_medium=email&utm_campaign=kit_day3`

  const subject = `How's your ${label} week going?`
  const included = [
    "A 7-day meal guide with simple recipes, plus vegetarian, vegan and gluten-free swaps",
    "A shopping list for the week",
    "Seven 20 to 30 minute movement sessions",
    "A daily routine card for morning, daytime and evening",
    "A week-two plan, so the habits keep going",
  ]

  const html = `<!DOCTYPE html>
<html>
  <body style="margin:0;padding:0;background:#f5f0e8;">
    <div style="max-width:560px;margin:0 auto;padding:32px 24px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Georgia,serif;color:#2c2218;">
      <p style="font-size:20px;font-weight:800;margin:0 0 24px;color:#3d2e1e;">DoshaFlow</p>
      <div style="background:#ffffff;border-radius:16px;padding:28px 24px;">
        <p style="font-size:15px;line-height:1.7;margin:0 0 14px;">Hi,</p>
        <p style="font-size:15px;line-height:1.7;margin:0 0 14px;">A few days ago you took the DoshaFlow quiz and got a ${escapeHtml(label)} result. By now you've probably tried one or two of the habits in your starter plan, and noticed that the hard part isn't knowing what to do. It's what to cook on Tuesday night.</p>
        <p style="font-size:15px;line-height:1.7;margin:0 0 14px;">That's why I made the Dosha Kit. It turns your result into a full week you can follow without thinking:</p>
        <ul style="padding-left:20px;margin:0 0 14px;font-size:15px;line-height:1.6;">${included
          .map((item) => `<li style="margin:0 0 6px;">${escapeHtml(item)}</li>`)
          .join("")}</ul>
        <p style="font-size:15px;line-height:1.7;margin:0 0 20px;">${escapeHtml(KIT_LINE[resultType])}</p>
        <p style="text-align:center;margin:0 0 12px;"><a href="${kitUrl}" style="display:inline-block;background:${color};color:#ffffff;font-weight:700;font-size:15px;padding:12px 24px;border-radius:999px;text-decoration:none;">See the Dosha Kit, $24</a></p>
        <p style="font-size:13px;line-height:1.6;color:#7a6a58;margin:0 0 20px;text-align:center;">Instant PDF download. If it isn't useful, email within 14 days for a full refund.</p>
        <p style="font-size:15px;line-height:1.7;margin:0;">Either way, keep going with the starter plan. A week of the same two habits does more than a perfect plan you drop on day three.</p>
        <p style="font-size:15px;line-height:1.7;margin:16px 0 0;">Alex Osborne<br />Founder, DoshaFlow</p>
      </div>
      <p style="font-size:12px;line-height:1.6;color:#7a6a58;margin:24px 0 0;">DoshaFlow is educational wellness content, not medical advice. You're getting this because you asked for your starter plan on the DoshaFlow dosha quiz. This is the only follow-up about it. <a href="${unsubscribeUrl}" style="color:#7a5c3e;">Unsubscribe</a></p>
      <p style="font-size:12px;line-height:1.6;color:#7a6a58;margin:8px 0 0;">DoshaFlow &middot; ${escapeHtml(mailingAddress)}</p>
    </div>
  </body>
</html>`

  const text = [
    "Hi,",
    "",
    `A few days ago you took the DoshaFlow quiz and got a ${label} result. By now you've probably tried one or two of the habits in your starter plan, and noticed that the hard part isn't knowing what to do. It's what to cook on Tuesday night.`,
    "",
    "That's why I made the Dosha Kit. It turns your result into a full week you can follow without thinking:",
    ...included.map((item) => `- ${item}`),
    "",
    KIT_LINE[resultType],
    "",
    `See the Dosha Kit, $24: ${kitUrl}`,
    "Instant PDF download. If it isn't useful, email within 14 days for a full refund.",
    "",
    "Either way, keep going with the starter plan. A week of the same two habits does more than a perfect plan you drop on day three.",
    "",
    "Alex Osborne",
    "Founder, DoshaFlow",
    "",
    "DoshaFlow is educational wellness content, not medical advice. You're getting this because you asked for your starter plan on the DoshaFlow dosha quiz. This is the only follow-up about it.",
    `Unsubscribe: ${unsubscribeUrl}`,
    `DoshaFlow, ${mailingAddress}`,
  ].join("\n")

  return { subject, html, text }
}
