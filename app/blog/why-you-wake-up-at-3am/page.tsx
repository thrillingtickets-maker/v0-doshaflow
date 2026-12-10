import { Navigation } from "@/components/navigation"
import { ArticleHero } from "@/components/article-hero"
import { ArticleEmailCapture } from "@/components/article-email-capture"
import { ArticleQuizCta } from "@/components/article-quiz-cta"
import { QuizCta, withQuizLine } from "@/components/QuizCta"
import { processArticleContent, splitArticleIntro } from "@/lib/process-article-content"
import { calculateReadingTime, formatReadingTime } from "@/lib/reading-time"
import { RelatedReading } from "@/components/related-reading"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { postLastModified } from "@/lib/post-lastmod"

export const dynamic = "force-dynamic"

const TITLE = "Why You Wake Up at 3am: The Ayurvedic Explanation"
const CATEGORY = "Sleep"
const DATE = "June 24, 2026"
const UPDATED = "November 30, 2026"
const AUTHOR = "Alex"
const DESCRIPTION =
  "Waking between 2 and 4am and can't get back to sleep? The Ayurvedic Vata explanation, how it overlaps with cortisol, alcohol and blood sugar, and what to do before bed and at 3am."

export const metadata = {
  title: `${TITLE} | DoshaFlow`,
  description: DESCRIPTION,
  alternates: {
    canonical: "https://www.doshaflow.com/blog/why-you-wake-up-at-3am",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "article",
    url: "https://www.doshaflow.com/blog/why-you-wake-up-at-3am",
    siteName: "DoshaFlow",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | DoshaFlow`,
    description: DESCRIPTION,
    images: ["/opengraph-image"],
  },
}

const dek =
  "If you fall asleep fine but wake between 2 and 4am, Ayurveda has a specific explanation: the Vata hours of the night. Here is how it overlaps with modern sleep science, how it differs by dosha, and what to do about it."

const content = `<p>Waking at 3am is a different problem from struggling to fall asleep. You drop off without much trouble, sleep soundly for a few hours, and then, somewhere between 2 and 4am, you are suddenly awake. The house is quiet, your body is tired, and your mind is running anyway. If this happens most nights, it is a pattern, and patterns have causes.</p>

<p>This guide is only about night waking: why the 2–4am window is so common, what Ayurveda says is happening, where that overlaps with modern sleep science, and what to do before bed and in the moment. If your main problem is lying awake at the start of the night, read <a href="/blog/ayurveda-for-insomnia">Ayurveda for insomnia</a>, which covers falling asleep and long-term sleep patterns by dosha.</p>

<div style="background:#f0ebe2;border-radius:12px;padding:48px;text-align:center;margin:48px 0;">
  <div style="font-size:64px;font-weight:700;color:#8c7055;font-family:Georgia,serif;">2–4am</div>
  <div style="color:#b5763a;font-size:14px;letter-spacing:0.1em;text-transform:uppercase;margin:8px 0;">The Vata hours of the night</div>
  <div style="color:#8a7a6a;font-size:15px;margin-top:16px;max-width:500px;margin-left:auto;margin-right:auto;">In Ayurvedic time theory, Vata naturally rises in the early hours. When Vata is balanced you sleep through it. When it is already elevated, this is when it wakes you.</div>
</div>

<h2>The Vata Hours of the Night</h2>
<p>Ayurveda divides the 24-hour day into six windows of roughly four hours, each associated with one dosha.</p>

<p>Early evening, from about 6 to 10pm, is Kapha time: heavy, slow and naturally sleepy. From 10pm to 2am is Pitta time, when traditional texts describe the body as busy with digestion and repair. From 2 to 6am is Vata time, governed by the qualities of air and movement: light, quick, mobile and cold.</p>

<p>Vata governs the nervous system and the mind. In the Ayurvedic model, when your Vata is balanced you pass through its window without noticing. When Vata is already elevated by irregular routines, stress, travel, overwork or constant stimulation, its natural rise in the early hours tips you out of sleep. That is why the waking time is so consistent: it is the meeting point of an aggravated dosha and the hours when that dosha naturally peaks.</p>

<p>This is a traditional framework rather than a laboratory finding, but it is a practical one. It tells you what kind of support to reach for: warmth, routine, grounding and calm, which are the opposite qualities to Vata.</p>

<h2>Where Modern Sleep Science Overlaps</h2>
<p>Several well-documented changes happen in the second half of the night, and each one can wake a sensitive system.</p>

<p><strong>The cortisol rhythm.</strong> Cortisol is lowest around the start of the night and begins climbing in the early morning hours, peaking shortly after you wake. In a calm system the rise is gentle. Under chronic stress the rhythm can become more reactive, and that early climb is more likely to pull you into full wakefulness.</p>

<p><strong>Lighter sleep.</strong> Deep sleep is concentrated in the first few hours of the night. After that, sleep cycles contain more light sleep and REM, so you are naturally closer to the surface. A noise, a change in temperature or a worrying thought is more likely to wake you at 3am than at midnight.</p>

<p><strong>Blood sugar dips.</strong> If dinner was very sugary, very small, or eaten late and followed by a reactive drop, the body may release stress hormones overnight to keep blood glucose steady. For some people that is enough to wake them.</p>

<p><strong>Alcohol rebound.</strong> Alcohol can make it easier to fall asleep, but as it is metabolised over the following hours, sleep becomes lighter and more broken. That rebound tends to land in the second half of the night, which is why a couple of evening drinks so often show up as 3am waking.</p>

<p><strong>Stress and rumination.</strong> A mind that has been switched on all day does not fully switch off at night. Once you surface from light sleep, an alert brain grabs onto unfinished business and a brief waking stretches into an hour.</p>

<p>Ayurveda describes the same picture in different language. An elevated Vata system is light, reactive and easily disturbed, so it responds to these normal nightly shifts by waking up instead of rolling over.</p>

<h2>How 3am Waking Differs for Vata, Pitta and Kapha</h2>
<p>The quality of the waking tells you more than the clock does. Notice how you feel in the first minute after you wake.</p>

<div style="border:1px solid #e0d5c5;border-radius:8px;overflow:hidden;margin:40px 0;">
  <div style="display:grid;grid-template-columns:1fr 1fr 1fr;background:#2a1f14;padding:12px 20px;">
    <div style="font-size:11px;letter-spacing:0.1em;color:#b5763a;text-transform:uppercase;">Vata waking</div>
    <div style="font-size:11px;letter-spacing:0.1em;color:#b5763a;text-transform:uppercase;">Pitta waking</div>
    <div style="font-size:11px;letter-spacing:0.1em;color:#b5763a;text-transform:uppercase;">Kapha waking</div>
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr 1fr;padding:14px 20px;background:#faf7f2;border-bottom:1px solid #e0d5c5;">
    <div style="font-size:13px;color:#4a3728;">Sudden, usually 2–4am</div>
    <div style="font-size:13px;color:#4a3728;">Often a little later, 3–5am</div>
    <div style="font-size:13px;color:#4a3728;">Closer to dawn, 4–6am</div>
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr 1fr;padding:14px 20px;background:#f5f0e8;border-bottom:1px solid #e0d5c5;">
    <div style="font-size:13px;color:#4a3728;">Scattered, racing thoughts; vague unease</div>
    <div style="font-size:13px;color:#4a3728;">Focused on a problem; irritable or driven</div>
    <div style="font-size:13px;color:#4a3728;">No racing thoughts; heavy and flat</div>
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr 1fr;padding:14px 20px;background:#faf7f2;">
    <div style="font-size:13px;font-weight:600;color:#2a1f14;">Needs warmth and routine</div>
    <div style="font-size:13px;font-weight:600;color:#2a1f14;">Needs cooling and an earlier switch-off</div>
    <div style="font-size:13px;font-weight:600;color:#2a1f14;">Needs lightness and a fixed wake time</div>
  </div>
</div>

<p><strong>Vata-type waking</strong> is the most common. You wake suddenly and your mind starts at once, jumping between topics rather than settling on one. You may feel cold, restless or anxious without a specific worry. Support means warmth and regularity: a warm, cooked dinner, a fixed bedtime, warm oil on the feet and an extra layer if you run cold.</p>

<p><strong>Pitta-type waking</strong> feels hot and purposeful. You wake already working on a problem, sometimes irritated, often too warm under the covers. Support means cooling: a cooler bedroom, lighter bedding, less alcohol and spicy food in the evening, and a firm stop to work and planning well before bed.</p>

<p><strong>Kapha-type waking</strong> is less common. There are no racing thoughts, just heaviness and an inability to drift back off despite feeling exhausted, and it can go along with low mood. Support means lightness: a smaller, earlier dinner, movement during the day, and getting up at the same time each morning rather than lying in.</p>

<p>Not sure which pattern is yours? Your constitution shapes how imbalance shows up, which is why the free <a href="/quiz?source=why-you-wake-up-at-3am">dosha quiz</a> is a useful starting point.</p>

<h2>What Makes 3am Waking Worse</h2>

<div style="background:#f5f0e8;border-radius:12px;padding:36px;margin:40px 0;">
  <div style="font-size:11px;letter-spacing:0.15em;color:#b5763a;text-transform:uppercase;margin-bottom:24px;">Common amplifiers</div>
  <div style="display:flex;flex-direction:column;gap:12px;">
    <div style="display:grid;grid-template-columns:160px 1fr;gap:16px;padding:14px;background:white;border-radius:8px;">
      <div style="font-size:13px;font-weight:700;color:#2a1f14;">Evening alcohol</div>
      <div style="font-size:13px;color:#4a3728;">Even one or two drinks can fragment the second half of the night. Many regular drinkers never connect the two.</div>
    </div>
    <div style="display:grid;grid-template-columns:160px 1fr;gap:16px;padding:14px;background:white;border-radius:8px;">
      <div style="font-size:13px;font-weight:700;color:#2a1f14;">Late or heavy dinners</div>
      <div style="font-size:13px;color:#4a3728;">A large meal close to bed keeps digestion busy during the Pitta hours and can unsettle blood sugar later in the night.</div>
    </div>
    <div style="display:grid;grid-template-columns:160px 1fr;gap:16px;padding:14px;background:white;border-radius:8px;">
      <div style="font-size:13px;font-weight:700;color:#2a1f14;">Stimulation before bed</div>
      <div style="font-size:13px;color:#4a3728;">News, email and social media keep the mind in problem-solving mode. The content matters as much as the screen light.</div>
    </div>
    <div style="display:grid;grid-template-columns:160px 1fr;gap:16px;padding:14px;background:white;border-radius:8px;">
      <div style="font-size:13px;font-weight:700;color:#2a1f14;">Irregular bedtimes</div>
      <div style="font-size:13px;color:#4a3728;">Vata is aggravated by irregularity. Shifting sleep times confuses the body clock and makes early waking more likely.</div>
    </div>
    <div style="display:grid;grid-template-columns:160px 1fr;gap:16px;padding:14px;background:white;border-radius:8px;">
      <div style="font-size:13px;font-weight:700;color:#2a1f14;">Afternoon caffeine</div>
      <div style="font-size:13px;color:#4a3728;">Caffeine has a half-life of around five hours in most adults, so an afternoon coffee is still active at bedtime and lightens your sleep.</div>
    </div>
  </div>
</div>

<h2>An Evening Protocol for Sleeping Through</h2>
<p>Night waking is mostly prevented in the hours before bed. These steps work best together, and most people need three to six weeks of consistency before the pattern shifts.</p>

<ol>
  <li><strong>Finish dinner 2–3 hours before bed, ideally by early evening.</strong> Make it warm, cooked and moderate, with enough protein, fat and slow carbohydrate to keep you steady, but without the heaviness of a big late meal.</li>
  <li><strong>Keep alcohol out of the evening</strong>, at least for a few weeks while you test the pattern. It is the most common hidden cause of 3am waking.</li>
  <li><strong>Stop caffeine by early afternoon</strong>, including strong tea, energy drinks and dark chocolate.</li>
  <li><strong>Take a wind-down hour.</strong> Dim the lights, put work and news away, and choose slow activities: a bath, gentle stretching, a printed book or quiet conversation.</li>
  <li><strong>Rub warm oil into the soles of your feet.</strong> A few minutes with sesame oil, or coconut oil if you run hot, is a traditional Ayurvedic practice for calming Vata before sleep.</li>
  <li><strong>Keep the same bedtime and wake time every day</strong>, weekends included. A regular rhythm is one of the most reliable ways to steady the body clock.</li>
  <li><strong>Consider traditional herbs with care.</strong> <a href="/blog/ashwagandha-benefits">Ashwagandha</a> is traditionally used for stress and sleep and has been studied with modest, variable results. Jatamansi is traditionally used for a restless Vata mind. Check with a doctor or pharmacist first if you take medication, are pregnant, or have a thyroid condition.</li>
</ol>

<h2>What to Do When You're Awake at 3am</h2>
<p>Once you are awake, the goal is not to force sleep. It is to keep your nervous system calm enough for sleep to come back on its own.</p>

<ul>
  <li><strong>Leave the phone alone.</strong> Checking the time, messages or news switches your brain fully on. Turn the clock away from you too.</li>
  <li><strong>Lengthen your exhale.</strong> Breathe in through the nose for 4 counts and out for 6 to 8 counts, for about ten rounds. A slower exhale is one of the simplest ways to nudge the body towards its rest-and-digest state.</li>
  <li><strong>Fix the physical signal.</strong> If you are cold, add socks or a blanket. If you are hot, push back the covers or cool your face and wrists.</li>
  <li><strong>Give your mind somewhere slow to go.</strong> Instead of fighting your thoughts, scan slowly through the body from feet to head, or count breaths down from 100.</li>
  <li><strong>Park the to-do list.</strong> If one task keeps looping, write it in a single line on paper by the bed, then return to the breath.</li>
  <li><strong>Get up after about 20 minutes.</strong> If you are still wide awake, go somewhere dim and do something quiet until you feel sleepy, then go back to bed. Lying there frustrated teaches your body that bed is a place for being awake.</li>
</ul>

<p>Avoid a large snack or a drink to knock yourself back out. If you regularly wake up hungry, look at the size and timing of your dinner instead.</p>

<div style="background:#faf7f2;border:1px solid #e0d5c5;border-radius:12px;padding:32px;margin:48px 0;">
  <div style="font-size:11px;letter-spacing:0.15em;color:#b5763a;text-transform:uppercase;margin-bottom:12px;">When to see a doctor</div>
  <div style="font-size:15px;color:#3a3a3a;line-height:1.7;margin-bottom:12px;">Ayurvedic routines are a reasonable first step for occasional night waking, but they are not a substitute for medical care. Speak to a doctor if you regularly wake with any of the following:</div>
  <ul>
    <li>A racing or pounding heart, chest discomfort or breathlessness</li>
    <li>Night sweats</li>
    <li>Loud snoring, gasping or choking, or a partner noticing pauses in your breathing</li>
    <li>Persistent low mood, loss of interest, or waking with a sense of dread</li>
    <li>Night waking that has lasted more than a few weeks or is affecting your days</li>
  </ul>
</div>

<p>If stress is the thread running through all of this, the fuller guide to <a href="/blog/how-to-reduce-cortisol-naturally">reducing cortisol naturally</a> goes deeper, and <a href="/blog/ayurvedic-herbs-for-sleep">Ayurvedic herbs for sleep</a> explains which traditional remedies suit which pattern.</p>

<h2>Frequently asked questions</h2>
<h3>Why do I keep waking up at 3am?</h3>
<p>In Ayurveda, 2 to 6am is Vata time, when the dosha of movement and the nervous system naturally rises. If your Vata is already elevated, the normal early-morning rise in cortisol, the shift into lighter sleep and any blood sugar dip are enough to wake you, often at the same time each night.</p>
<h3>Is waking up at 3am a sign of anxiety?</h3>
<p>Not necessarily. A racing but unfocused mind is classic Vata waking, a hot, problem-solving mind is more Pitta, and waking heavy and flat is more Kapha. Ongoing anxiety or low mood alongside night waking is worth discussing with a doctor.</p>
<h3>Why do I wake at 3am after drinking alcohol?</h3>
<p>Alcohol makes it easier to fall asleep, but as your body metabolises it over the next few hours, sleep becomes lighter and more fragmented. That rebound usually lands in the second half of the night.</p>
<h3>How long does it take to stop waking at 3am?</h3>
<p>With a consistent evening routine, dinner finished 2 to 3 hours before bed, no evening alcohol and a fixed bedtime, most people notice a change within three to six weeks. Irregular weeks tend to reset the pattern.</p>
<h3>Should I get out of bed if I can't get back to sleep?</h3>
<p>If you are still wide awake after about 20 minutes, yes. Go somewhere dim, do something quiet without a screen, and return to bed when you feel sleepy.</p>

<div style="background:#f0ebe2;border-radius:12px;padding:36px;margin:48px 0;text-align:center;">
  <div style="font-size:11px;letter-spacing:0.15em;color:#b5763a;text-transform:uppercase;margin-bottom:12px;">Understand your pattern</div>
  <div style="font-size:18px;font-weight:700;color:#2a1f14;font-family:Georgia,serif;margin-bottom:16px;">Your dosha shapes why you wake at 3am and which changes will help most.</div>
  <a href="/quiz?source=why-you-wake-up-at-3am" style="display:inline-block;background:#2a1f14;color:#f5f0e8;padding:14px 28px;border-radius:8px;text-decoration:none;font-weight:600;font-size:15px;">Take the Free Dosha Quiz →</a>
</div>`

const PAGE_URL = "https://www.doshaflow.com/blog/why-you-wake-up-at-3am"

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: TITLE,
    description: DESCRIPTION,
    datePublished: new Date(DATE).toISOString(),
    dateModified: postLastModified["why-you-wake-up-at-3am"]
      ? new Date(postLastModified["why-you-wake-up-at-3am"]).toISOString()
      : new Date(DATE).toISOString(),
    mainEntityOfPage: { "@type": "WebPage", "@id": PAGE_URL },
    url: PAGE_URL,
    author: { "@type": "Person", name: "Alex Osborne", url: "https://www.doshaflow.com/founder" },
    publisher: { "@type": "Organization", name: "DoshaFlow", "@id": "https://www.doshaflow.com/#organization" },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.doshaflow.com" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.doshaflow.com/blog" },
      { "@type": "ListItem", position: 3, name: TITLE, item: PAGE_URL },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Why do I keep waking up at 3am?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "In Ayurveda, 2 to 6am is Vata time, when the dosha of movement and the nervous system naturally rises. If your Vata is already elevated, the normal early-morning rise in cortisol, the shift into lighter sleep and any blood sugar dip are enough to wake you, often at the same time each night.",
        },
      },
      {
        "@type": "Question",
        name: "Is waking up at 3am a sign of anxiety?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Not necessarily. A racing but unfocused mind is classic Vata waking, a hot, problem-solving mind is more Pitta, and waking heavy and flat is more Kapha. Ongoing anxiety or low mood alongside night waking is worth discussing with a doctor.",
        },
      },
      {
        "@type": "Question",
        name: "Why do I wake at 3am after drinking alcohol?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Alcohol makes it easier to fall asleep, but as your body metabolises it over the next few hours, sleep becomes lighter and more fragmented. That rebound usually lands in the second half of the night.",
        },
      },
      {
        "@type": "Question",
        name: "How long does it take to stop waking at 3am?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "With a consistent evening routine, dinner finished 2 to 3 hours before bed, no evening alcohol and a fixed bedtime, most people notice a change within three to six weeks. Irregular weeks tend to reset the pattern.",
        },
      },
      {
        "@type": "Question",
        name: "Should I get out of bed if I can't get back to sleep?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "If you are still wide awake after about 20 minutes, yes. Go somewhere dim, do something quiet without a screen, and return to bed when you feel sleepy.",
        },
      },
    ],
  },
]

export default function WhyYouWakeUpAt3amPage() {
  const readingTime = calculateReadingTime(content)
  const { intro, body } = splitArticleIntro(processArticleContent(content))

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navigation />
      <main style={{ minHeight: "100vh", backgroundColor: "#fdf8f3" }}>
        <ArticleHero title={TITLE} category={CATEGORY} date={DATE} highlightWord="3am" />
        <article style={{ paddingBottom: "96px" }}>
          <div style={{ maxWidth: "680px", margin: "0 auto", padding: "0 24px" }}>
            {/* Hero to Body Transition */}
            <div style={{ paddingTop: "56px", paddingBottom: "40px", borderBottom: "1px solid #e8d9c5", marginBottom: "48px" }}>
              {/* Metadata with Author Byline + Reading Time */}
              <div style={{ display: "flex", gap: "24px", flexWrap: "wrap", fontSize: "14px", color: "#8a7a5a", marginBottom: "28px" }}>
                <span>{`${AUTHOR} · ${DATE}`}</span>
                <span>{`Updated: ${UPDATED}`}</span>
                <span>{formatReadingTime(readingTime)}</span>
              </div>

              {/* Dek / Subheadline */}
              <div
                style={{
                  fontSize: "18px",
                  lineHeight: 1.75,
                  color: "#5a5a5a",
                  fontWeight: 500,
                  marginTop: "20px",
                  maxWidth: "720px",
                }}
              >
                {dek}
              </div>
            </div>

            {/* Back Link */}
            <Link
              href="/blog"
              style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "#8a7a5a", fontSize: "14px", marginBottom: "40px", textDecoration: "none", cursor: "pointer" }}
            >
              <ArrowLeft size={16} />
              Back to Blog
            </Link>

            {/* Post Content */}
            <style>{`
            @import url('https://fonts.googleapis.com/css2?family=Lora:wght@400;500;600;700&display=swap');
            
            article div h2 {
              font-family: 'Lora', serif;
              font-size: 28px;
              font-weight: 600;
              margin: 56px 0 28px 0;
              color: #2c1a0e;
              line-height: 1.3;
              letter-spacing: -0.5px;
            }
            
            article div h3 {
              font-family: 'Lora', serif;
              font-size: 22px;
              font-weight: 600;
              margin: 48px 0 24px 0;
              color: #2c1a0e;
              line-height: 1.3;
              letter-spacing: -0.3px;
            }
            
            article div h4 {
              font-family: 'Lora', serif;
              font-size: 18px;
              font-weight: 600;
              margin: 32px 0 16px 0;
              color: #2c1a0e;
              line-height: 1.3;
            }
            
            article div p {
              margin: 20px 0;
              font-size: 17px;
              line-height: 1.85;
              color: #3a3a3a;
              font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", sans-serif;
            }
            
            article div p:first-of-type {
              font-size: 19px;
              line-height: 1.95;
              color: #2c1a0e;
              font-weight: 500;
              margin-top: 0;
              margin-bottom: 28px;
            }
            
            article div ul, article div ol {
              margin: 28px 0;
              padding-left: 32px;
            }
            
            article div li {
              margin: 12px 0;
              font-size: 17px;
              line-height: 1.85;
              color: #3a3a3a;
            }
            
            article div strong {
              font-weight: 600;
              color: #2c1a0e;
            }
            
            article div em {
              font-style: italic;
              color: #2c1a0e;
            }
            
            article div a {
              color: #c49a6c;
              text-decoration: underline;
              font-weight: 500;
              transition: color 0.2s;
            }
            
            article div a:hover {
              color: #b5893f;
            }
            
            article div blockquote {
              border-left: 3px solid #c49a6c;
              margin: 32px 0;
              padding: 24px 28px;
              background-color: rgba(242, 237, 226, 0.5);
              font-style: italic;
              color: #2c1a0e;
              font-size: 17px;
              line-height: 1.85;
              font-family: 'Lora', serif;
              font-weight: 500;
            }
            
            article div blockquote p {
              margin: 0;
            }
            
            article div hr {
              border: none;
              height: 1px;
              background-color: #e8d9c5;
              margin: 48px 0;
            }

            article div [style*="background"] {
              box-sizing: border-box;
            }

            article div [style*="display: grid"] {
              box-sizing: border-box;
            }

            article div [style*="display: grid"] > div {
              box-sizing: border-box;
            }

            article div [style*="padding: 32px"] {
              box-sizing: border-box;
            }

            article div [style*="padding: 24px"] {
              box-sizing: border-box;
            }

            article div [style*="border-left"] {
              box-sizing: border-box;
            }

            article div [style*="border-radius"] ul {
              margin: 0;
              padding-left: 20px;
            }

            article div [style*="border-radius"] li {
              margin: 8px 0;
            }

            article div [style*="font-size: 32px"] {
              display: block;
            }

            article div [style*="font-size: 48px"] {
              display: block;
            }

            article div h2 {
              position: relative;
              padding-bottom: 16px;
              margin-bottom: 32px;
            }

            article div h2::after {
              content: '';
              position: absolute;
              bottom: 0;
              left: 0;
              width: 40px;
              height: 3px;
              background: linear-gradient(90deg, #c49a6c 0%, #d4a876 100%);
              border-radius: 2px;
            }

            article div blockquote {
              position: relative;
              overflow: hidden;
            }

            article div blockquote::before {
              content: '';
              position: absolute;
              left: 0;
              top: 0;
              bottom: 0;
              width: 4px;
              background: linear-gradient(180deg, #c49a6c 0%, #a67c52 100%);
            }

            article div p:first-of-type::first-letter {
              font-size: 1.2em;
              font-weight: 700;
              color: #c49a6c;
            }

            article div ul li::before {
              content: '◆';
              margin-right: 12px;
              color: #c49a6c;
              font-size: 0.6em;
              position: relative;
              top: 2px;
            }

            article div ul {
              list-style: none;
              padding-left: 0;
            }

            article div p strong {
              background: rgba(196, 154, 108, 0.08);
              padding: 2px 6px;
              border-radius: 3px;
              font-weight: 600;
            }

            article div code {
              background: rgba(196, 154, 108, 0.08);
              padding: 2px 6px;
              border-radius: 3px;
              font-family: 'Monaco', 'Courier New', monospace;
              font-size: 0.95em;
              color: #8A7660;
            }

            article div table {
              width: 100%;
              border-collapse: collapse;
              margin: 32px 0;
              border: 1px solid #e8d9c5;
              border-radius: 4px;
              overflow: hidden;
            }

            article div table th {
              background: rgba(196, 154, 108, 0.08);
              padding: 16px;
              text-align: left;
              font-weight: 600;
              color: #8A7660;
              border-bottom: 2px solid #e8d9c5;
            }

            article div table td {
              padding: 12px 16px;
              border-bottom: 1px solid #e8d9c5;
            }

            article div table tr:hover {
              background: rgba(196, 154, 108, 0.04);
            }

            article div dt {
              font-weight: 600;
              color: #8A7660;
              margin-top: 16px;
              margin-bottom: 8px;
            }

            article div dd {
              margin-left: 16px;
              margin-bottom: 16px;
              color: #3a3a3a;
              line-height: 1.85;
            }

            article div h2 + p {
              font-size: 16px;
              color: #666;
              font-style: italic;
              margin-bottom: 24px;
            }

            /* Body continues after the inline CTA: don't re-apply lead/drop-cap styling */
            article div.article-body-continued p:first-of-type {
              font-size: 17px;
              line-height: 1.85;
              color: #3a3a3a;
              font-weight: 400;
              margin-top: 20px;
              margin-bottom: 20px;
            }

            article div.article-body-continued p:first-of-type::first-letter {
              font-size: inherit;
              font-weight: inherit;
              color: inherit;
            }
          `}</style>
            <div
              style={{ color: "#2c1a0e", lineHeight: 1.85 }}
              dangerouslySetInnerHTML={{ __html: intro }}
            />

            {/* Inline Conversion CTA - after intro */}
            <ArticleQuizCta sourceSlug="why-you-wake-up-at-3am" />

            {body && (
              <div
                className="article-body-continued"
                style={{ color: "#2c1a0e", lineHeight: 1.85 }}
                dangerouslySetInnerHTML={{ __html: withQuizLine(body, CATEGORY, "why-you-wake-up-at-3am") }}
              />
            )}

            <QuizCta sourceSlug="why-you-wake-up-at-3am" />

            {/* Email Capture Section - near end, before related reading */}
            <ArticleEmailCapture articleTitle={TITLE} />

            {/* Related Reading Section */}
            <RelatedReading currentSlug="why-you-wake-up-at-3am" />

            {/* Post Footer - Back Link */}
            <footer style={{ marginTop: "64px", paddingTop: "32px", borderTop: "1px solid #e8d9c5" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <Link
                  href="/blog"
                  style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "#8a7a5a", fontSize: "14px", textDecoration: "none", cursor: "pointer" }}
                >
                  <ArrowLeft size={16} />
                  Back to all posts
                </Link>
                <Link
                  href="/start-here"
                  style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "#8a7a5a", fontSize: "14px", textDecoration: "none", cursor: "pointer", marginTop: "8px" }}
                >
                  Explore more guides →
                </Link>
              </div>
            </footer>
          </div>
        </article>
      </main>
    </>
  )
}
