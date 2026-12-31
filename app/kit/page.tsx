import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { TeaWaitlist } from "./tea-waitlist"

// The Dosha Kit was retired on Dec 31, 2026. This page stays at /kit (no URL
// changes until Feb 5, 2027) because older posts and pins still link here, and
// it now sends visitors to the free quiz and dosha guides. It sells nothing.

const guides = [
  { name: "Vata", href: "/vata", elements: "Air + Space", text: "Warmth, steady routine and grounding food for a quick, restless system." },
  { name: "Pitta", href: "/pitta", elements: "Fire + Water", text: "Cooling food, a real lunch break and effort that doesn't tip into burnout." },
  { name: "Kapha", href: "/kapha", elements: "Earth + Water", text: "Lighter, warmly spiced meals and movement early in the day." },
]

export default function KitPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navigation />

      <section className="px-6 pt-32 pb-16 md:pt-40 md:pb-20 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-serif text-4xl md:text-6xl font-medium mb-6 text-balance">Start with your dosha, for free.</h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 text-pretty">
            The Dosha Kit is no longer available. Everything you need to get started is free on DoshaFlow: a 3-minute quiz
            that shows your dosha, and a full guide for each type.
          </p>
          <Link
            href="/quiz"
            className="inline-block rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-sm hover:opacity-90"
          >
            Take the free dosha quiz
          </Link>
        </div>
      </section>

      <section className="px-6 py-16 bg-secondary/30">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-medium text-center mb-10">Free guides for each dosha</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {guides.map((g) => (
              <Link key={g.name} href={g.href} className="rounded-2xl border border-border bg-card p-6 hover:border-primary">
                <div className="text-xs uppercase tracking-wide text-muted-foreground mb-2">{g.elements}</div>
                <h3 className="font-serif text-2xl font-medium mb-2">{g.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{g.text}</p>
                <span className="text-sm font-semibold text-primary">Read the {g.name} guide →</span>
              </Link>
            ))}
          </div>
          <p className="text-center text-sm text-muted-foreground mt-8">
            Want a sample week of meals and movement?{" "}
            <Link href="/samples" className="font-medium text-primary hover:underline">
              See a sample week for each dosha
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Tea waitlist */}
      <section className="px-6 py-14 text-center">
        <div className="max-w-2xl mx-auto">
          <p className="text-lg mb-6">
            Our first blends are on their way, starting with Cool As F*ck and Stop Spiraling. Join the waitlist for
            first access and 20% off your first pouch.
          </p>
          <TeaWaitlist />
          <p className="text-xs text-muted-foreground mt-4">
            One email when the tea is ready, plus the occasional good read. Unsubscribe anytime.
          </p>
        </div>
      </section>

      <section className="px-6 pb-12">
        <p className="max-w-3xl mx-auto text-center text-xs text-muted-foreground">
          Educational wellness content, not medical advice. Check with your doctor before making changes if you're pregnant,
          nursing, on medication or managing a health condition. A trained Ayurvedic practitioner can assess you in much
          more depth than an online quiz.
        </p>
      </section>

      <Footer />
    </main>
  )
}
