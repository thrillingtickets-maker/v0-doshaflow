import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { getPostBySlug } from "@/lib/posts"
import { RETREAT_DAYS, firstRetreatImage } from "@/lib/retreat-days"
import { ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { collectionPageJsonLd, jsonLdString, postListItems } from "@/lib/collection-schema"

const TITLE = "Ayurvedic Retreat Journal: 14 Days in Bengaluru, Day by Day | DoshaFlow"
const DESCRIPTION =
  "A 14-day journal from a traditional Ayurvedic retreat near Bengaluru: the daily schedule, each treatment explained, the food, and what it was really like."
const URL = "https://www.doshaflow.com/journal"

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    url: URL,
    images: [
      {
        url: "https://www.doshaflow.com/images/retreat/retreat-window-seat-lotus-pond-courtyard.webp",
        width: 1024,
        height: 768,
        alt: "Window seat looking over a lotus pond courtyard at an Ayurvedic retreat near Bengaluru",
      },
    ],
  },
  alternates: { canonical: URL },
}

type Treatment = {
  name: string
  what: string
  felt: string
  days: number[]
  more?: { href: string; label: string }
}

const TREATMENTS: Treatment[] = [
  {
    name: "Abhyanga",
    what: "A full-body warm oil massage, here done by two therapists working in silence and in the same rhythm. It was the first treatment on arrival and came back most days of the first week.",
    felt: "By the second session he had stopped bracing for it. By Day 4 he described the point, about forty minutes in, where the body \"simply surrenders the tension it has been holding.\"",
    days: [1, 2, 4],
    more: { href: "/blog/abhyanga-benefits", label: "How to do a short abhyanga at home" },
  },
  {
    name: "Shirodhara",
    what: "A thin, steady stream of warm oil poured from a hanging brass pot onto the forehead, for about 45 minutes in this programme.",
    felt: "The Day 3 entry calls it \"a complete absence of thought\" and says he could not tell afterwards whether 45 minutes or two hours had passed.",
    days: [3],
  },
  {
    name: "Takradhara",
    what: "The same pouring technique as shirodhara, but with cool buttermilk infused with herbs instead of warm oil, for about thirty minutes.",
    felt: "The practitioner told him it is meant for \"the kind of mind that will not turn off.\" He came out of it feeling more coherent than he had in days.",
    days: [5],
  },
  {
    name: "Swedana (herbal steam)",
    what: "Sitting in a wooden steam cabinet with only the head outside while steam from medicinal herbs fills the box. It often follows an oil treatment.",
    felt: "He called it \"a sauna designed by someone who had seen a guillotine described but never actually seen one,\" and walked out of it exhausted and clean.",
    days: [4, 8],
  },
  {
    name: "Kizhi (pinda sweda)",
    what: "Cloth bundles packed with dried herbs, heated and then pressed and tapped rhythmically over the body.",
    felt: "Warm, firm and \"oddly satisfying in the way that deep tissue work is satisfying.\"",
    days: [7],
  },
  {
    name: "Herbal head and hair treatments",
    what: "A thick herbal paste worked into the scalp and left on for about an hour, once finished with a large leaf tied over the head.",
    felt: "Heavy and slow afterwards, \"like my head had been turned down a few notches.\"",
    days: [2, 7],
  },
  {
    name: "Basti and virechana",
    what: "Two of the five classical panchakarma treatments: basti is a medicated enema and virechana a supervised herbal purge. In this programme they ran through most of the second week, with a doctor checking in daily.",
    felt: "The hardest part of the retreat by his own account, and the part the practitioners said mattered most. These are clinic treatments, not something to copy at home.",
    days: [7, 8, 9, 10, 12],
    more: { href: "/blog/panchakarma-guide", label: "What each panchakarma treatment involves, and who should avoid it" },
  },
  {
    name: "Nadi pariksha (pulse reading)",
    what: "The Ayurvedic doctor's reading of the pulse at three positions on the wrist, each linked to one of the three doshas.",
    felt: "On Day 4 the doctor described his sleep, digestion and habit of pushing through tiredness from his wrist alone, then prescribed rest.",
    days: [1, 4],
    more: { href: "/quiz", label: "Take the free dosha quiz" },
  },
  {
    name: "Yoga, sound baths and the rest",
    what: "A 7am yoga class most days, meditation, sound baths, a cooking class, and in the last days a dry powder scrub and a herbal facial.",
    felt: "A yoga adjustment on Day 5 eased back tightness he had carried for years. He slept through his first meditation class and decided it counted.",
    days: [5, 8, 9, 13],
  },
]

const HONEST = [
  {
    title: "The first few days are mostly rest.",
    body: "By Day 8 he wrote that the first days were \"a wash\" and that the real retreat started around Day 4 or 5. Arriving tired means the first stretch goes on recovering.",
    day: 8,
  },
  {
    title: "Sleep can stay hard the whole time.",
    body: "Day 3 brought the first eight-hour night in years, and then most nights ran between one and a half and five and a half hours. The entries say so plainly rather than tidying it up.",
    day: 5,
  },
  {
    title: "It is a wise system, not precision medicine.",
    body: "On Day 7 he noted that the herbal formulas were matched to him, but the treatments are broadly a menu the retreat offers everyone: \"a very wise system applied with care and experience.\"",
    day: 7,
  },
  {
    title: "You can say no.",
    body: "On Day 6 he turned down a treatment he was not ready for. The doctor supported it, and the journal treats that as listening to his body rather than failing.",
    day: 6,
  },
  {
    title: "Feelings come up.",
    body: "With the usual distractions gone, Day 9 describes a wave of sadness with nothing to hold it off. It is not an easy entry to read.",
    day: 9,
  },
  {
    title: "The retreat is a container, not a cure.",
    body: "A craving on Day 10 made him write that distance from normal life had been doing a lot of the work, and that the real task was a plan for going home.",
    day: 10,
  },
]

const TAKE_HOME = [
  { habit: "Warm food at set meal times.", href: "/blog/ayurvedic-gut-health", label: "Ayurvedic gut health guide" },
  { habit: "No snacking, and a ten-minute walk after every meal.", href: "/blog/ayurvedic-gut-health", label: "why it helps digestion" },
  { habit: "Early nights, with the phone out of the bedroom.", href: "/blog/how-to-fix-sleep-schedule", label: "fixing a sleep schedule" },
  {
    habit: "Cumin, coriander and fennel tea after meals, which the Day 8 cooking class called medicine, not garnish.",
    href: "/blog/best-ayurvedic-tea-digestion",
    label: "teas for digestion",
  },
]

const FAQS = [
  {
    q: "What happens at an Ayurvedic retreat?",
    a: "In this journal, each day followed a printed timetable: yoga at 7am, breakfast at 8, a treatment in the morning, lunch at 1pm, another treatment in the afternoon and dinner at 7pm, with the doctor checking in. The first week was oil treatments and rest. The second week added the cleansing treatments of panchakarma, and the stay ended with gentler scrubs and a facial.",
  },
  {
    q: "How long should an Ayurvedic retreat be?",
    a: "This one lasted 14 days. On Day 4 Alex wrote that two weeks was enough to understand what the fix looks like rather than to finish it, and the first several days went on simply resting.",
  },
  {
    q: "What do you eat at an Ayurvedic retreat?",
    a: "Small vegetarian South Indian meals: dal, rice, chapati, vegetable curries, dosa with sambar for breakfast, and mostly steamed vegetables during the cleansing days. Portions were smaller than he was used to, and by Day 13 he was full on half of what he ate on Day 2.",
  },
  {
    q: "Can you do panchakarma at home?",
    a: "No. Basti and virechana were done under a doctor's daily supervision, and the panchakarma guide explains why they are clinic treatments. What travels home is the simple part: warm meals at set times, a walk after eating and early nights.",
  },
  {
    q: "Does DoshaFlow run or sell retreats?",
    a: "No. DoshaFlow does not run, sell or earn commission on retreats. The journal is a personal account of one stay, shared as it happened.",
  },
  {
    q: "Is this medical advice?",
    a: "No. It is one person's experience, written by someone who is not a doctor. Talk to your own doctor before a retreat, especially before cleansing treatments or if you take medication.",
  },
]

const card = "bg-card border border-border rounded-2xl"
const accentLink = "text-[#C97F3D] hover:underline"

export default function JournalPage() {
  const days = RETREAT_DAYS.flatMap((d) => {
    const post = getPostBySlug(d.slug)
    return post ? [{ ...d, post }] : []
  })
  const cookingClass = getPostBySlug("ayurvedic-cooking-class")
  const listed = [...days.map((d) => d.post), ...(cookingClass ? [cookingClass] : [])]

  const collectionJsonLd = collectionPageJsonLd({
    name: TITLE,
    description: DESCRIPTION,
    url: URL,
    items: postListItems(listed),
  })
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  }
  const dayHref = (n: number) => `/blog/retreat-day-${n}`

  return (
    <main className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(collectionJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faqJsonLd) }} />
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-12 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block px-4 py-1.5 bg-[#C97F3D]/10 text-[#C97F3D] text-xs font-medium tracking-widest uppercase rounded-full mb-6">
            From the Retreat
          </span>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
            Ayurvedic Retreat Journal: 14 Days in Bengaluru
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            In May and June 2026, DoshaFlow founder Alex Osborne spent two weeks at a traditional Ayurvedic retreat
            near Bengaluru, India, and wrote about every day: the treatments, the food, the doctor, and the parts
            that were hard. This page is the guide to that journal. Nothing on it is for sale.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/blog/retreat-day-1"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#2c1a0e] text-[#fdf8f1] text-sm font-medium"
            >
              Start at Day 1
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/quiz?source=journal"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-[#C97F3D] text-[#C97F3D] text-sm font-medium"
            >
              Take the free dosha quiz
            </Link>
          </div>
        </div>
      </section>

      <section className="px-6 pb-12">
        <div className="max-w-4xl mx-auto">
          <figure>
            <Image
              src="/images/retreat/retreat-window-seat-lotus-pond-courtyard.webp"
              alt="Window seat with cushions looking over a lotus pond courtyard and gardens at an Ayurvedic retreat near Bengaluru"
              width={1024}
              height={768}
              priority
              sizes="(max-width: 896px) 100vw, 896px"
              className="w-full h-auto rounded-2xl"
            />
            <figcaption className="text-sm text-muted-foreground mt-3 text-center">
              The window seat over the lotus pond courtyard, where the plan for going home was written on Day 13.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Short answer */}
      <section className="px-6 pb-16">
        <div className={`max-w-3xl mx-auto p-8 ${card}`}>
          <h2 className="font-serif text-2xl text-foreground mb-4">What an Ayurvedic retreat is really like</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Slower, quieter and more structured than a spa. Every day ran on a fixed timetable of yoga, small
            vegetarian meals and two treatments, with a doctor who took time to listen. The first days were mostly
            rest, the demanding cleansing treatments came in the second week, and the biggest change he noticed was
            not any single treatment but the pace.
          </p>
          <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-4 text-sm">
            {[
              ["Where", "A traditional Ayurvedic retreat near Bengaluru, Karnataka, India"],
              ["When", "May 25 to June 7, 2026"],
              ["Length", "14 days, one journal entry for each"],
              ["A typical day", "Yoga 7am, breakfast 8am, treatments, lunch 1pm, treatments, dinner 7pm"],
              ["Food", "Small vegetarian South Indian meals, no alcohol"],
              ["Why he went", "Years of anxiety, poor sleep and addiction"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="font-medium text-foreground">{k}</dt>
                <dd className="text-muted-foreground">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Treatments */}
      <section className="px-6 pb-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl text-foreground mb-3">The treatments, explained</h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            What each treatment in the journal is, what it felt like from the table, and the day to read about it.
          </p>
          <div className="grid sm:grid-cols-2 gap-6 mb-10">
            <figure>
              <Image
                src="/images/retreat/shirodhara-warm-oil-brass-pot-forehead.webp"
                alt="Shirodhara treatment: warm oil pouring from a hanging brass pot onto the forehead at an Ayurvedic retreat in Bengaluru"
                width={768}
                height={1024}
                sizes="(max-width: 640px) 100vw, 360px"
                className="w-full h-auto rounded-2xl"
              />
              <figcaption className="text-sm text-muted-foreground mt-2">Shirodhara, Day 3.</figcaption>
            </figure>
            <figure>
              <Image
                src="/images/retreat/kizhi-herbal-potli-bundles-herb-powder.webp"
                alt="Cloth kizhi (potli) bundles and a pile of loose herb powder laid out before a pinda sweda treatment"
                width={768}
                height={1024}
                sizes="(max-width: 640px) 100vw, 360px"
                className="w-full h-auto rounded-2xl"
              />
              <figcaption className="text-sm text-muted-foreground mt-2">Kizhi bundles before a treatment, Day 7.</figcaption>
            </figure>
          </div>
          <div className="space-y-6">
            {TREATMENTS.map((t) => (
              <div key={t.name} className={`p-6 ${card}`}>
                <h3 className="font-serif text-xl text-foreground mb-2">{t.name}</h3>
                <p className="text-muted-foreground leading-relaxed mb-2">{t.what}</p>
                <p className="text-muted-foreground leading-relaxed mb-3 italic">{t.felt}</p>
                <p className="text-sm text-muted-foreground">
                  Read about it on{" "}
                  {t.days.map((n, i) => (
                    <span key={n}>
                      {i > 0 && (i === t.days.length - 1 ? " and " : ", ")}
                      <Link href={dayHref(n)} className={accentLink}>
                        Day {n}
                      </Link>
                    </span>
                  ))}
                  .
                  {t.more && (
                    <>
                      {" "}
                      <Link href={t.more.href} className={accentLink}>
                        {t.more.label}
                      </Link>
                      .
                    </>
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Day by day */}
      <section className="px-6 pb-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-serif text-3xl text-foreground mb-3 text-center">The journal, day by day</h2>
          <p className="text-muted-foreground leading-relaxed mb-10 text-center max-w-2xl mx-auto">
            Start at Day 1 to read it in order, or jump to the day that covers what you want to know.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {days.map(({ day, slug, summary, treatments, post }, i) => {
              const img = firstRetreatImage(post.content)
              return (
              <article
                key={slug}
                className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 focus-within:shadow-lg focus-within:shadow-primary/5"
              >
                {img && (
                  <Link href={`/blog/${slug}`} tabIndex={-1} aria-hidden="true">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img.src}
                      alt=""
                      width={600}
                      height={400}
                      loading={i < 3 ? "eager" : "lazy"}
                      decoding="async"
                      className="w-full h-48 object-cover"
                    />
                  </Link>
                )}
                <div className="p-6">
                  <span className="text-xs font-medium tracking-widest uppercase text-[#C97F3D]">
                    Day {day} &middot; {post.date}
                  </span>
                  <Link
                    href={`/blog/${slug}`}
                    className="block focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary rounded"
                  >
                    <h3 className="font-serif text-xl text-foreground mt-2 mb-3 group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                  </Link>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-3">{summary}</p>
                  <p className="text-xs text-muted-foreground mb-4">{treatments.join(" \u00b7 ")}</p>
                  <Link
                    href={`/blog/${slug}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#C97F3D] hover:gap-3 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary rounded"
                  >
                    Read Day {day}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
              )
            })}
          </div>
          {cookingClass && (
            <div className={`mt-8 p-6 ${card} md:flex md:items-center md:gap-8`}>
              <Image
                src="/images/retreat/cooking-class-spice-box-prep-tray-clay-pot.webp"
                alt="Steel spice box with turmeric, mustard seeds and ground spices beside a prep tray and a clay pot at a retreat cooking class"
                width={768}
                height={1024}
                sizes="(max-width: 768px) 100vw, 200px"
                className="w-full md:w-48 h-auto rounded-xl mb-4 md:mb-0"
              />
              <div>
                <span className="text-xs font-medium tracking-widest uppercase text-[#C97F3D]">Field notes</span>
                <h3 className="font-serif text-xl text-foreground mt-2 mb-2">
                  <Link href="/blog/ayurvedic-cooking-class" className="hover:text-primary">
                    {cookingClass.title}
                  </Link>
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  The retreat kitchen&apos;s rules on fresh food, clay pots and oils, with the okra recipe from the
                  cooking class.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Honest notes */}
      <section className="px-6 pb-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl text-foreground mb-3">What the brochures leave out</h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            The journal was written day by day, before any of it could be smoothed over. These are the things it
            says that a retreat website usually will not.
          </p>
          <div className="space-y-5">
            {HONEST.map((h) => (
              <div key={h.title}>
                <h3 className="font-serif text-lg text-foreground mb-1">{h.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {h.body}{" "}
                  <Link href={dayHref(h.day)} className={accentLink}>
                    Read Day {h.day}
                  </Link>
                  .
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Take home */}
      <section className="px-6 pb-16">
        <div className={`max-w-3xl mx-auto p-8 ${card}`}>
          <h2 className="font-serif text-2xl text-foreground mb-3">What came home</h2>
          <p className="text-muted-foreground leading-relaxed mb-5">
            On the drive out on Day 14, he wrote down what he was keeping. None of it needs a retreat.
          </p>
          <ul className="space-y-3">
            {TAKE_HOME.map((t) => (
              <li key={t.habit} className="text-muted-foreground leading-relaxed">
                <span className="text-foreground">{t.habit}</span>{" "}
                <Link href={t.href} className={accentLink}>
                  ({t.label})
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-muted-foreground leading-relaxed mt-6">
            The retreat matched its herbal formulas to his dosha. The{" "}
            <Link href="/quiz" className={accentLink}>
              free dosha quiz
            </Link>{" "}
            shows yours in about two minutes, along with the daily routine that fits it.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 pb-24">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl text-foreground mb-8">Questions about Ayurvedic retreats</h2>
          <div className="space-y-6">
            {FAQS.map((f) => (
              <div key={f.q}>
                <h3 className="font-serif text-lg text-foreground mb-2">{f.q}</h3>
                <p className="text-muted-foreground leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground mt-10">
            Written from the journal by the{" "}
            <Link href="/founder" className={accentLink}>
              DoshaFlow founder
            </Link>
            . Educational wellness content, not medical advice. See how articles are written on the{" "}
            <Link href="/transparency" className={accentLink}>
              transparency page
            </Link>
            .
          </p>
        </div>
      </section>

      <Footer />
    </main>
  )
}
