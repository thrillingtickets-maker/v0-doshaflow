import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export const metadata: Metadata = {
  title: "Privacy Policy — DoshaFlow",
  description: "DoshaFlow's privacy policy: what we collect from the quiz and email list, how we use it, who processes it, how cookies are used, and your rights over your data.",
  alternates: { canonical: "https://www.doshaflow.com/privacy" },
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      
      <article className="px-6 py-12 md:py-20 bg-background">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Privacy Policy
          </h1>
          <p className="text-sm text-muted-foreground mb-12">
            Last updated: December 2026
          </p>

          <div className="prose prose-sm max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">
                What we collect
              </h2>
              <p className="text-foreground leading-relaxed mb-4">
                We collect three types of information:
              </p>
              <ul className="space-y-3 text-foreground leading-relaxed ml-4">
                <li><strong>Email addresses</strong> — from our waitlist and newsletter signup forms. We use these to send you occasional wellness guides and product updates.</li>
                <li><strong>Quiz results</strong> — the quiz scores your answers in your browser. If you ask us to email your plan, we save your result (your dosha and its Vata, Pitta and Kapha percentages) with your email address so we can send it. Your individual answers are not saved.</li>
                <li><strong>Basic analytics</strong> — we track which pages you visit to understand which content is most useful. This is aggregated data only — we cannot see your individual browsing history.</li>
                <li><strong>Ad measurement</strong> — we use the Pinterest tag to see whether our Pinterest ads lead to visits, email signups or clicks to buy the Dosha Kit. Pinterest receives the pages you visit on our site and those actions, never your email address or quiz answers.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">
                How we use it
              </h2>
              <ul className="space-y-3 text-foreground leading-relaxed ml-4">
                <li><strong>Email list:</strong> We send occasional wellness guides, herbal recommendations, and updates about DoshaFlow. This is never more than once a week.</li>
                <li><strong>Quiz personalization:</strong> Your quiz responses determine your dosha and are used to personalize your quiz results and recommendations.</li>
                <li><strong>Content improvement:</strong> Analytics help us understand which guides, articles, and dosha information is most helpful so we can create more of it.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">
                Data sharing
              </h2>
              <p className="text-foreground leading-relaxed">
                We do not sell your data to third parties. The Pinterest tag shares the pages you visit and the actions listed above with Pinterest so we can measure our ads; it is switched off if your browser sends a Global Privacy Control or Do Not Track signal. Your email address and quiz result are stored by Kit (formerly ConvertKit), which runs our email list. Resend delivers the plan emails we send after the quiz. Both process your data only to provide these services to us.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">
                Cookies
              </h2>
              <p className="text-foreground leading-relaxed">
                We use basic session cookies to keep you logged into your account and analytics cookies to track page visits. The Pinterest tag sets cookies that Pinterest uses to measure ads, which can recognize your browser across sites. It does not load if your browser sends a Global Privacy Control or Do Not Track signal, and you can also block it in your browser settings.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">
                Your rights
              </h2>
              <ul className="space-y-3 text-foreground leading-relaxed ml-4">
                <li><strong>Unsubscribe:</strong> Every email we send includes an unsubscribe link. Click it and you're removed from our list immediately.</li>
                <li><strong>Data deletion:</strong> Email <a href="mailto:alex@doshaflow.com" className="text-primary hover:text-primary/80 underline">alex@doshaflow.com</a> to request deletion of your personal data. We will delete it within 30 days.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">
                Questions?
              </h2>
              <p className="text-foreground leading-relaxed">
                If you have any questions about this privacy policy or how we use your data, email <a href="mailto:alex@doshaflow.com" className="text-primary hover:text-primary/80 underline">alex@doshaflow.com</a>.
              </p>
            </section>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  )
}
