// The free starter plan emailed from the quiz results. Built on the server from
// the same copy the results page shows, so the email always matches what the
// visitor saw. Sent through Resend by /api/subscribe, so it arrives whether or
// not Kit has an automation set up.

import { DOSHA_NAMES, DOSHA_PLAN } from "@/lib/dosha-plan"
import { seasonalGuide } from "@/lib/seasonal-guide"
import { results } from "@/lib/dosha-quiz-data"
import { DOSHA_RESULT_LABELS, rankDoshas, type DoshaResultType } from "@/lib/dosha-result"

const SITE = "https://www.doshaflow.com"

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

type Section = { heading: string; items: string[]; ordered?: boolean }

export function buildPlanEmail(params: {
  resultType: DoshaResultType
  vata: number
  pitta: number
  kapha: number
  /** Signed link that stops the follow-up email and newsletter. */
  unsubscribeUrl?: string
}) {
  const { resultType, vata, pitta, kapha, unsubscribeUrl } = params
  const copy = results[resultType]
  const label = DOSHA_RESULT_LABELS[resultType]
  const [first] = rankDoshas(vata, pitta, kapha)
  const plan = DOSHA_PLAN[first.key]
  const color = copy.kitColor

  const seasonal = seasonalGuide(first.key)
  const sections: Section[] = [
    { heading: `Your ${seasonal.label} guide for ${DOSHA_NAMES[first.key]}`, items: seasonal.tips },
    { heading: "Three things to try this week", items: plan.thisWeek, ordered: true },
    { heading: "Morning routine", items: plan.morning },
    { heading: "Food suggestions", items: copy.diet },
    { heading: "Sleep", items: plan.sleep },
    { heading: "Stress support", items: plan.stress },
    { heading: "Movement", items: copy.movement },
    { heading: "Herbs traditionally used for your type", items: copy.herbs },
  ]

  const subject = `Your ${label} dosha result and plan from DoshaFlow`
  const kitUrl = `${SITE}/kit?utm_source=quiz_email&utm_medium=email&utm_campaign=starter_plan`
  const quizUrl = `${SITE}/quiz?utm_source=quiz_email&utm_medium=email&utm_campaign=starter_plan`

  const sectionHtml = sections
    .map((section) => {
      const tag = section.ordered ? "ol" : "ul"
      const items = section.items
        .map((item) => `<li style="margin:0 0 6px;">${escapeHtml(item)}</li>`)
        .join("")
      return `
        <h2 style="font-size:13px;letter-spacing:0.08em;text-transform:uppercase;color:#7a5c3e;margin:28px 0 10px;">${escapeHtml(section.heading)}</h2>
        <${tag} style="padding-left:20px;margin:0;font-size:15px;line-height:1.6;color:#2c2218;">${items}</${tag}>`
    })
    .join("")

  const html = `<!DOCTYPE html>
<html>
  <body style="margin:0;padding:0;background:#f5f0e8;">
    <div style="max-width:560px;margin:0 auto;padding:32px 24px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Georgia,serif;color:#2c2218;">
      <p style="font-size:20px;font-weight:800;margin:0 0 24px;color:#3d2e1e;">DoshaFlow</p>
      <div style="background:#ffffff;border-radius:16px;padding:28px 24px;">
        <p style="display:inline-block;background:${color};color:#ffffff;font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;padding:4px 12px;border-radius:999px;margin:0 0 12px;">Your dosha result</p>
        <h1 style="font-size:30px;margin:0 0 4px;color:#3d2e1e;">${escapeHtml(label)}</h1>
        <p style="font-size:15px;color:#7a6a58;margin:0 0 16px;">${escapeHtml(copy.subtitle)}</p>
        <p style="font-size:14px;color:#55483a;margin:0 0 16px;">Vata ${vata}% &middot; Pitta ${pitta}% &middot; Kapha ${kapha}%</p>
        <p style="font-size:15px;line-height:1.7;margin:0;">${escapeHtml(copy.description)}</p>
        <p style="font-size:15px;line-height:1.7;margin:16px 0 0;">Your dominant pattern is ${escapeHtml(DOSHA_NAMES[first.key])}, so this starter plan builds on that. Pick one or two habits and keep them for a week before adding more.</p>
        ${sectionHtml}
        <p style="font-size:13px;line-height:1.6;color:#7a6a58;margin:16px 0 0;">Check with a doctor or pharmacist before taking any herbal supplement, especially if you are pregnant, breastfeeding or take medication.</p>
      </div>
      <div style="background:#ffffff;border:2px solid ${color};border-radius:16px;padding:24px;margin-top:16px;text-align:center;">
        <p style="font-size:18px;font-weight:800;margin:0 0 8px;color:#3d2e1e;">Want the full 7-day version? It&#39;s free.</p>
        <p style="font-size:14px;line-height:1.6;color:#55483a;margin:0 0 16px;">The Dosha Kit has a 7-day meal guide, shopping list, daily routine and movement sessions for every dosha. A free PDF, yours to keep.</p>
        <a href="${kitUrl}" style="display:inline-block;background:${color};color:#ffffff;font-weight:700;font-size:15px;padding:12px 24px;border-radius:999px;text-decoration:none;">Get the free Dosha Kit</a>
      </div>
      <p style="font-size:12px;line-height:1.6;color:#7a6a58;margin:24px 0 0;">This plan describes traditional Ayurvedic tendencies for education and self-understanding. It is not medical advice or a diagnosis. You received it because you asked for it on the DoshaFlow dosha quiz. <a href="${quizUrl}" style="color:#7a5c3e;">Retake the quiz</a>${
        unsubscribeUrl ? ` &middot; <a href="${unsubscribeUrl}" style="color:#7a5c3e;">Unsubscribe</a>` : ""
      }</p>
    </div>
  </body>
</html>`

  const text = [
    `Your DoshaFlow result: ${label} (${copy.subtitle})`,
    `Vata ${vata}% / Pitta ${pitta}% / Kapha ${kapha}%`,
    "",
    copy.description,
    "",
    ...sections.flatMap((section) => [
      section.heading.toUpperCase(),
      ...section.items.map((item, i) => (section.ordered ? `${i + 1}. ${item}` : `- ${item}`)),
      "",
    ]),
    "Check with a doctor or pharmacist before taking any herbal supplement, especially if you are pregnant, breastfeeding or take medication.",
    "",
    `Want the full 7-day version? Get the free Dosha Kit: ${kitUrl}`,
    "",
    "This plan is for education and self-understanding, not medical advice. You received it because you asked for it on the DoshaFlow dosha quiz.",
    ...(unsubscribeUrl ? [`Unsubscribe: ${unsubscribeUrl}`] : []),
  ].join("\n")

  return { subject, html, text }
}

export { escapeHtml }
