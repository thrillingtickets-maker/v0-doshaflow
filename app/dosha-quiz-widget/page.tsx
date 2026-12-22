import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { QuizWidgetCode, QuizWidgetPreview } from "@/components/quiz-widget-embed"

export const metadata: Metadata = {
  title: { absolute: "Free Dosha Quiz Widget for Your Website | DoshaFlow" },
  description:
    "Add a free Vata, Pitta and Kapha quiz to your yoga studio or wellness site. One copy-paste embed, results shown right on your page, no sign-up and no cookies.",
  alternates: { canonical: "https://www.doshaflow.com/dosha-quiz-widget" },
  openGraph: {
    title: "Free Dosha Quiz Widget for Your Website",
    description:
      "A free, copy-paste dosha quiz for yoga studios, Ayurveda practitioners and wellness blogs. Results show on your page.",
    type: "website",
    url: "https://www.doshaflow.com/dosha-quiz-widget",
  },
}

const platforms = [
  { name: "WordPress", how: "Add a Custom HTML block where you want the quiz and paste the code." },
  { name: "Squarespace", how: "Add a Code block, paste the code and leave Display Source off." },
  { name: "Wix", how: "Add Embed Code, then Embed HTML, and paste the code. Make the box about 700px tall." },
  { name: "Webflow", how: "Drag in an Embed element and paste the code." },
]

const terms = [
  "The widget is free for any website, including business sites. There is nothing to sign up for.",
  "Please keep the \"Dosha quiz by DoshaFlow\" credit line under the quiz, visible and unchanged. You may add rel=\"nofollow\" to it if your site's policy calls for that.",
  "Please don't change the questions or present the results as your own clinical assessment.",
  "The quiz is educational. It is not a diagnosis and doesn't replace advice from a qualified practitioner.",
  "We may improve the questions or result wording over time; your embed updates on its own.",
]

const faqs = [
  {
    q: "Does it slow down my site?",
    a: "No. The quiz is one small page with no fonts, libraries or ads, and the embed code loads it only when a visitor scrolls near it.",
  },
  {
    q: "Does it collect my visitors' data?",
    a: "No. It sets no cookies, asks for no email and sends no answers anywhere. The result is worked out in the visitor's browser and shown on your page.",
  },
  {
    q: "Is it the same quiz as on DoshaFlow?",
    a: "Yes. It asks the same 25 questions and uses the same scoring as our free dosha quiz, with a shorter result. Visitors who want more can open the full guide for their dosha.",
  },
  {
    q: "Can I change the size or colors?",
    a: "You can change the width and the corner rounding in the code. The small script in the code makes the height fit each step; without it, the quiz stays 640px tall and scrolls inside its box.",
  },
]

export default function DoshaQuizWidgetPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <header className="px-6 pt-32 pb-12 md:pt-40 md:pb-16 bg-secondary/30 border-b border-border/60">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block px-4 py-2 mb-6 text-sm font-medium tracking-wide uppercase bg-card text-secondary-foreground rounded-full border border-border/60">
            Free for your website
          </span>
          <h1 className="font-serif text-4xl md:text-5xl font-medium text-foreground mb-5 text-balance">
            Add a free dosha quiz to your site
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto text-pretty">
            For yoga studios, Ayurveda practitioners and wellness writers. Your visitors find out
            whether they lean Vata, Pitta or Kapha without leaving your page. Copy one snippet and
            you&apos;re done.
          </p>
        </div>
      </header>

      <article className="px-6 py-16 md:py-20 bg-background">
        <div className="max-w-3xl mx-auto space-y-16">
          <section>
            <h2 className="font-serif text-2xl md:text-3xl font-medium text-foreground mb-4">
              Try it
            </h2>
            <p className="text-foreground/90 leading-relaxed mb-6">
              This is exactly what your visitors will see: 25 short questions, then their result
              with a Vata, Pitta and Kapha breakdown and three food ideas to start with.
            </p>
            <div className="max-w-[620px] mx-auto">
              <QuizWidgetPreview />
            </div>
          </section>

          <section>
            <h2 className="font-serif text-2xl md:text-3xl font-medium text-foreground mb-4">
              Copy the code
            </h2>
            <p className="text-foreground/90 leading-relaxed mb-6">
              Paste this into any page that accepts HTML. The quiz fits the width of your content
              area.
            </p>
            <QuizWidgetCode />
            <ul className="mt-8 space-y-3">
              {platforms.map((p) => (
                <li key={p.name} className="text-foreground/90 leading-relaxed">
                  <strong className="font-medium text-foreground">{p.name}:</strong> {p.how}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl md:text-3xl font-medium text-foreground mb-4">
              Terms of use
            </h2>
            <ul className="space-y-3 list-disc pl-5">
              {terms.map((t) => (
                <li key={t} className="text-foreground/90 leading-relaxed">
                  {t}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl md:text-3xl font-medium text-foreground mb-6">
              Questions
            </h2>
            <div className="space-y-8">
              {faqs.map((f) => (
                <div key={f.q}>
                  <h3 className="font-medium text-foreground mb-2">{f.q}</h3>
                  <p className="text-foreground/90 leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
            <p className="text-foreground/90 leading-relaxed mt-10">
              Want a different size or something that isn&apos;t covered here? Write to{" "}
              <a href="mailto:hello@doshaflow.com" className="text-primary underline underline-offset-4">
                hello@doshaflow.com
              </a>
              . You can also take the{" "}
              <a href="/quiz" className="text-primary underline underline-offset-4">
                full dosha quiz
              </a>{" "}
              here on DoshaFlow.
            </p>
          </section>
        </div>
      </article>

      <Footer />
    </main>
  )
}
