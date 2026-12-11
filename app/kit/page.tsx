import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { KIT_CHECKOUT_URL, KIT_PRICE } from "@/lib/kit"
import { TeaWaitlist } from "./tea-waitlist"

const inside = [
  { title: "Your Dosha Report", text: "What your type means day to day, and what to lean into this week." },
  { title: "7-day meal guide", text: "Breakfast, lunch and dinner for every day, with simple swaps for common diets." },
  { title: "Weekly shopping list", text: "One list for the whole week, grouped by food type." },
  { title: "7 movement sessions", text: "20 to 30 minutes each, paced for your type, with times and holds for every move." },
  { title: "Daily routine card", text: "A one-page morning, daytime and evening rhythm you can stick on the fridge." },
  { title: "Herb, spice and tea notes", text: "Everyday kitchen spices that fit your type, how to use them, and a safety note for each." },
  { title: "Your week-two plan", text: "How to keep what worked once the 7 days are up, plus a Day 7 reflection page." },
]

const types = [
  {
    name: "Vata",
    elements: "Air + Space",
    theme: "Grounded & Warm",
    text: "Warm, cooked, well-spiced meals, a steady daily rhythm, and slow movement with longer holds. Fewer cold salads and fewer frantic HIIT classes.",
  },
  {
    name: "Pitta",
    elements: "Fire + Water",
    theme: "Cool, Calm & Focused",
    text: "Cooling, satisfying meals that don't skip lunch, movement that's strong without turning into a competition, and an evening routine that lets you actually switch off.",
  },
  {
    name: "Kapha",
    elements: "Earth + Water",
    theme: "Light, Warm & Moving",
    text: "Lighter, brighter, warmly spiced meals, movement that gets your heart rate up early in the day, and a morning routine with some momentum to it.",
  },
]

const steps = [
  { title: "Take the free quiz.", text: "About 3 minutes. It tells you which guide to start with." },
  { title: "Get your kit.", text: "Pay once and download your PDFs right away. The link is in your receipt email too." },
  { title: "Run the week.", text: "Follow it as written, or pick the parts that fit your life. It's a guide, not a test." },
]

const forYou = [
  "You've read about doshas and want to know what to actually do on Monday.",
  "You like cooking simple food at home most days.",
  "You want a week-long structure, not a lifetime commitment.",
  "You're curious about Ayurveda but allergic to woo.",
]

const notForYou = [
  "You're looking for treatment for a health condition. Please see a doctor.",
  "You want a strict diet with calorie counts and macros.",
  "You want a live coach. This is a self-guided kit.",
]

const faqs = [
  {
    q: "Do I need to take the quiz first?",
    a: "It helps. The kit includes all three guides, and the free quiz tells you which one to start with. It takes about 3 minutes.",
  },
  {
    q: "What format is the kit?",
    a: "Three PDFs, one each for Vata, Pitta and Kapha, about 12 pages each. Read them on your phone, print them, or both.",
  },
  {
    q: "How fast do I get it?",
    a: "Right away. You can download the PDFs as soon as you pay, and the download link is in your receipt email too. If it isn't there in 15 minutes, check spam, then reach us through doshaflow.com/contact.",
  },
  { q: "Is this a subscription?", a: "No. You pay $24 once and the kit is yours." },
  {
    q: "I'm two doshas. What do I use?",
    a: "You get all three guides. Each one ends with a page on combining two types, including which guide to lean on as the seasons change.",
  },
  {
    q: "I'm vegetarian, vegan or gluten-free. Will it work?",
    a: "Most meals are plant-based already, and each guide lists simple swaps for common diets.",
  },
  {
    q: "Is this medical advice?",
    a: "No. DoshaFlow is educational wellness content. It isn't meant to diagnose, treat, cure or prevent any disease. If you're pregnant, nursing, taking medication or managing a health condition, check with your doctor before changing your diet, exercise or herbs.",
  },
  {
    q: "Who writes this?",
    a: "DoshaFlow's founder, Alex, out of a long personal practice of Ayurveda. Alex isn't a doctor or a credentialed Ayurvedic practitioner, and we don't claim otherwise.",
  },
  { q: "What if it isn't for me?", a: "If the kit isn't useful, email us within 14 days for a full refund." },
]

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
}

function BuyButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={KIT_CHECKOUT_URL}
      className={`inline-block rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-sm hover:opacity-90 ${className}`}
    >
      Get My Dosha Kit for {KIT_PRICE}
    </a>
  )
}

export default function KitPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Navigation />

      {/* Hero */}
      <section className="px-6 pt-32 pb-16 md:pt-40 md:pb-20 text-center">
        <div className="max-w-3xl mx-auto">
          <span className="inline-block px-4 py-2 mb-6 text-sm font-medium tracking-wide uppercase bg-card rounded-full border border-border/60">
            The Dosha Kit
          </span>
          <h1 className="font-serif text-4xl md:text-6xl font-medium mb-6 text-balance">Your dosha, finally put to work.</h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-4 text-pretty">
            The quiz told you your type. The Dosha Kit tells you what to eat, how to move and how to run your day for the
            next 7 days, written for your type.
          </p>
          <p className="text-sm text-muted-foreground mb-8">$24 one time. Instant download. No subscription, no upsell maze.</p>
          <BuyButton />
          <p className="mt-5">
            <a href="/quiz" className="text-sm font-medium text-primary hover:underline">
              Not sure of your type? Take the free quiz →
            </a>
          </p>
          <p className="mt-6 text-xs uppercase tracking-wide text-muted-foreground">
            Plain-English Ayurveda. No guru talk. No bullsh*t.
          </p>
        </div>
      </section>

      {/* What's inside */}
      <section className="px-6 py-16 bg-secondary/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-medium text-center mb-10">What's inside</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {inside.map((item, i) => (
              <div key={item.title} className="rounded-2xl border border-border bg-card p-6">
                <div className="text-xs font-semibold uppercase tracking-wide text-primary mb-2">{String(i + 1).padStart(2, "0")}</div>
                <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-muted-foreground mt-8">
            You get all three guides: Vata, Pitta and Kapha.
          </p>
        </div>
      </section>

      {/* Built for your type */}
      <section className="px-6 py-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-medium text-center mb-10">Built for your type</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {types.map((t) => (
              <div key={t.name} className="rounded-2xl border border-border bg-card p-6">
                <div className="text-xs font-semibold uppercase tracking-wide text-accent mb-1">{t.elements}</div>
                <h3 className="font-serif text-2xl font-medium">{t.name}</h3>
                <div className="italic text-muted-foreground mb-3">{t.theme}</div>
                <p className="text-sm">{t.text}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-muted-foreground mt-8 max-w-2xl mx-auto">
            Two doshas? Each guide ends with a page on combining them, including which one to lean on by season.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="px-6 py-16 bg-secondary/30">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-medium text-center mb-10">How it works</h2>
          <ol className="grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-card border border-border p-6">
                <div className="h-9 w-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold mb-4">
                  {i + 1}
                </div>
                <h3 className="font-semibold mb-1">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Peek inside */}
      <section className="px-6 py-14 text-center">
        <div className="max-w-2xl mx-auto">
          <p className="text-lg mb-6">
            Want to see it before you buy? Read the first 3 days of the Vata meal guide and movement sessions.
          </p>
          <a
            href="/samples"
            className="inline-block rounded-full border border-primary px-6 py-3 text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground"
          >
            See a sample report →
          </a>
        </div>
      </section>

      {/* For you / not for you */}
      <section className="px-6 py-16 bg-secondary/30">
        <div className="max-w-4xl mx-auto grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-card border border-border p-6">
            <h3 className="font-serif text-2xl font-medium mb-4">This is for you if</h3>
            <ul className="space-y-3 text-sm">
              {forYou.map((x) => (
                <li key={x} className="flex gap-3">
                  <span className="text-primary">✓</span>
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-card border border-border p-6">
            <h3 className="font-serif text-2xl font-medium mb-4">This isn't for you if</h3>
            <ul className="space-y-3 text-sm">
              {notForYou.map((x) => (
                <li key={x} className="flex gap-3">
                  <span className="text-muted-foreground">✕</span>
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Price block */}
      <section className="px-6 py-20" id="buy">
        <div className="max-w-xl mx-auto rounded-3xl border border-border bg-card p-8 md:p-10 text-center shadow-sm">
          <h2 className="font-serif text-3xl font-medium mb-2">The Dosha Kit</h2>
          <div className="font-serif text-5xl font-medium mb-4">{KIT_PRICE}</div>
          <p className="text-sm text-muted-foreground mb-8">
            Dosha Report · 7-day meal guide · shopping list · 7 movement sessions · daily routine card · herb, spice and tea
            notes · week-two plan · all three doshas
          </p>
          <BuyButton />
          <p className="text-xs text-muted-foreground mt-6">
            This is a digital download (PDF), so nothing ships. You can download it right after checkout and it's yours to
            keep. If the kit isn't useful, email us within 14 days for a full refund.
          </p>
        </div>
      </section>

      {/* Tea waitlist */}
      <section className="px-6 py-14 bg-secondary/30 text-center">
        <div className="max-w-2xl mx-auto">
          <p className="text-lg mb-6">
            Our first blends are on their way, starting with Chill the F*ck Out and Stop Spiraling. Join the waitlist for
            first access and 20% off your first pouch.
          </p>
          <TeaWaitlist />
          <p className="text-xs text-muted-foreground mt-4">
            One email when the tea is ready, plus the occasional good read. Unsubscribe anytime.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 py-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-medium text-center mb-10">Questions</h2>
          <div className="divide-y divide-border rounded-2xl border border-border bg-card">
            {faqs.map((f) => (
              <details key={f.q} className="group p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between font-medium">
                  {f.q}
                  <span className="ml-4 text-primary transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="px-6 pb-12">
        <p className="max-w-3xl mx-auto text-center text-xs text-muted-foreground">
          Educational wellness content, not medical advice. The Dosha Kit isn't intended to diagnose, treat, cure or prevent
          any disease. Check with your doctor before making changes if you're pregnant, nursing, on medication or managing a
          health condition. Results vary from person to person.
        </p>
      </section>

      <Footer />
    </main>
  )
}
