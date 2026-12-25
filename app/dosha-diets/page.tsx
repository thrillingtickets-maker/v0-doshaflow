import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Dosha Diet Plans: Vata, Pitta & Kapha Nutrition Guide",
  description: "How to eat for your dosha: diet guides for Vata, Pitta and Kapha, the principles that apply to every type, and how to start without overhauling everything.",
  openGraph: {
    title: "Dosha Diet Plans: Vata, Pitta & Kapha Nutrition Guide",
    description: "How to eat for your dosha: diet guides for Vata, Pitta and Kapha, the principles that apply to every type, and how to start without overhauling everything.",
    type: "website",
    url: "https://www.doshaflow.com/dosha-diets",
  },
  alternates: { canonical: "https://www.doshaflow.com/dosha-diets" },
}

export const dynamic = 'force-dynamic'

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What does eating for your dosha mean?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It means matching your food to your constitution using the rule that like increases like and opposites balance. Vata types favour warm, oily, grounding food, Pitta types favour cooling, calming food, and Kapha types favour light, warm, stimulating food."
      }
    },
    {
      "@type": "Question",
      "name": "How do I know which dosha to eat for?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Start with your dominant dosha from a constitution assessment, then adjust for what is currently aggravated. Most people are a blend, so you eat mainly for your lead dosha while easing whichever one is flaring right now."
      }
    },
    {
      "@type": "Question",
      "name": "What should each dosha avoid eating?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Vata is aggravated by cold, dry, raw food; Pitta by spicy, sour, fried and salty food; and Kapha by heavy, oily, sweet and cold food. Cutting the biggest aggravator usually helps faster than adding new foods."
      }
    },
    {
      "@type": "Question",
      "name": "Do I have to follow the dosha diet perfectly?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. The guidelines are starting points, not rigid rules. Timing, consistency and enjoying your food matter as much as the exact list, so aim for the general direction rather than perfection."
      }
    }
  ]
}

export default function DoshaDietsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block px-4 py-1.5 bg-[#C97F3D]/10 text-[#C97F3D] text-xs font-medium tracking-widest uppercase rounded-full mb-6">
            Dosha Diet Guides
          </span>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
            Eat for Your Constitution, Not Your Calories
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Your dosha may influence which foods feel supportive and which leave you feeling out of balance. Here are educational diet guides commonly used to support digestion and steady energy.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <article className="px-6 pb-24">
        <div className="max-w-2xl mx-auto space-y-12">
          {/* Introduction */}
          <section>
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-foreground mb-6">
              Why Diet Matters by Dosha
            </h2>
            <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>
                In Ayurveda, food is medicine. But what is medicine for one person may be poison for another. The difference is constitutional type — your dosha.
              </p>
              <p>
                Vata types need warming, grounding foods to balance their naturally mobile and light nature. Pitta types need cooling, calming foods to balance their inherent heat and intensity. Kapha types need stimulating, lightening foods to counter their naturally heavy and slow nature.
              </p>
              <p>
                The rule behind it is simple: like increases like, and opposites balance. Foods carry qualities too. A cold smoothie is cold, wet and light; hot ginger tea is hot and dry. Whatever qualities you eat increase in your body, so if you already run cold and dry, more cold, dry food pushes you further out of balance. The fix is to eat the opposite qualities.
              </p>
              <p>
                Eating according to your dosha is not about following a diet trend. It is about creating internal balance through food choices that match your individual biology. The result is better digestion, more stable energy, clearer skin, sounder sleep, and a body that naturally maintains its optimal weight.
              </p>
            </div>
          </section>

          {/* Diet Plans */}
          <section>
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-foreground mb-8">
              Complete Diet Plans by Dosha
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {/* Vata Diet */}
              <div className="border border-[#E0D5C5] rounded-lg p-8 hover:border-[#C97F3D] transition-colors">
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 bg-[#C97F3D]/10 text-[#C97F3D] text-xs font-medium tracking-widest uppercase rounded mb-4">
                    Vata Diet
                  </span>
                  <h3 className="font-serif text-2xl text-foreground">
                    Warming & Grounding
                  </h3>
                </div>
                <p className="text-muted-foreground mb-6">
                  Vata types thrive on warm, cooked, nourishing foods. Learn which foods calm your nervous system, stabilize your energy, and support deep digestion.
                </p>
                <ul className="text-sm text-muted-foreground mb-6 space-y-2">
                  <li><span className="font-medium text-foreground">Favour:</span> Warm soups and stews, cooked grains, root vegetables, ghee and warming spices, at the same times each day.</li>
                  <li><span className="font-medium text-foreground">Ease off:</span> Cold smoothies, raw salads, and dry, light snacks like crackers and popcorn. <Link href="/blog/vata-foods-to-avoid" className="text-[#C97F3D] hover:underline">Vata foods to avoid</Link></li>
                </ul>
                <Link 
                  href="/blog/vata-diet-plan" 
                  className="inline-flex items-center text-[#C97F3D] hover:text-[#A0662E] font-medium transition-colors"
                >
                  View Vata Diet Plan →
                </Link>
              </div>

              {/* Pitta Diet */}
              <div className="border border-[#E0D5C5] rounded-lg p-8 hover:border-[#C97F3D] transition-colors">
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 bg-[#C97F3D]/10 text-[#C97F3D] text-xs font-medium tracking-widest uppercase rounded mb-4">
                    Pitta Diet
                  </span>
                  <h3 className="font-serif text-2xl text-foreground">
                    Cooling & Soothing
                  </h3>
                </div>
                <p className="text-muted-foreground mb-6">
                  Pitta types need cooling, gentle foods to balance your natural intensity. Learn which foods reduce inflammation, cool your system, and support steady energy without burnout.
                </p>
                <ul className="text-sm text-muted-foreground mb-6 space-y-2">
                  <li><span className="font-medium text-foreground">Favour:</span> Coconut, leafy greens, sweet ripe fruit, basmati rice, and cooling spices like fennel, coriander and cardamom.</li>
                  <li><span className="font-medium text-foreground">Ease off:</span> Alcohol, and spicy, sour and fried food. Make lunch the main meal and keep dinner light. <Link href="/blog/pitta-foods-to-avoid" className="text-[#C97F3D] hover:underline">Pitta foods to avoid</Link></li>
                </ul>
                <Link 
                  href="/blog/pitta-diet-plan" 
                  className="inline-flex items-center text-[#C97F3D] hover:text-[#A0662E] font-medium transition-colors"
                >
                  View Pitta Diet Plan →
                </Link>
              </div>

              {/* Kapha Diet */}
              <div className="border border-[#E0D5C5] rounded-lg p-8 hover:border-[#C97F3D] transition-colors">
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 bg-[#C97F3D]/10 text-[#C97F3D] text-xs font-medium tracking-widest uppercase rounded mb-4">
                    Kapha Diet
                  </span>
                  <h3 className="font-serif text-2xl text-foreground">
                    Stimulating & Light
                  </h3>
                </div>
                <p className="text-muted-foreground mb-6">
                  Kapha types need warming, stimulating foods to build metabolic fire. Learn which foods increase energy, support weight management, and keep you feeling light and motivated.
                </p>
                <ul className="text-sm text-muted-foreground mb-6 space-y-2">
                  <li><span className="font-medium text-foreground">Favour:</span> Light grains like barley and millet, legumes, leafy greens, and warming spices like ginger and black pepper.</li>
                  <li><span className="font-medium text-foreground">Ease off:</span> Heavy, oily and sweet food, large breakfasts and late, heavy dinners. <Link href="/blog/kapha-foods-to-avoid" className="text-[#C97F3D] hover:underline">Kapha foods to avoid</Link></li>
                </ul>
                <Link 
                  href="/blog/kapha-diet-plan" 
                  className="inline-flex items-center text-[#C97F3D] hover:text-[#A0662E] font-medium transition-colors"
                >
                  View Kapha Diet Plan →
                </Link>
              </div>
            </div>
          </section>

          {/* Principles for every dosha */}
          <section>
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-foreground mb-6">
              Principles That Apply to Every Dosha
            </h2>
            <ul className="list-disc pl-6 space-y-3 text-lg leading-relaxed text-muted-foreground">
              <li>Eat at consistent times. Irregular eating weakens agni, the digestive fire.</li>
              <li>Make lunch your main meal. Digestion is strongest between about 11am and 2pm.</li>
              <li>Eat when you are genuinely hungry, and not while stressed or distracted.</li>
              <li>Favour warm, cooked food. Cold food is harder to digest.</li>
              <li>Finish dinner two to three hours before bed, ideally in the early evening.</li>
              <li>Stop before you are completely full, leaving about a quarter of the stomach free.</li>
              <li>Eat with the seasons: more warming food in winter, more cooling food in summer.</li>
            </ul>
          </section>

          {/* Two-dosha diets */}
          <section id="two-dosha-diets">
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-foreground mb-6">
              Diets for Two-Dosha Types
            </h2>
            <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>
                Most people are led by two doshas rather than one. The rule for a dual type is simple: keep the qualities both doshas agree on, and in each season lean toward the one that is flaring.
              </p>
              <ul className="list-disc pl-6 space-y-3">
                <li><span className="font-medium text-foreground">Vata-Pitta diet:</span> warm, regular, cooked meals for Vata, kept mild rather than spicy for Pitta. Favour basmati rice, ghee, sweet fruit, cooked vegetables and mung dal, and go easy on chilli, alcohol, coffee and raw salads. Lean cooler in summer and warmer and heavier in autumn. <Link href="/blog/vata-pitta-dosha" className="text-[#C97F3D] hover:underline">Vata-Pitta guide</Link></li>
                <li><span className="font-medium text-foreground">Pitta-Kapha diet:</span> light and cooling. Both doshas do well with bitter greens, legumes, barley, quinoa and plenty of vegetables, and both do badly with fried, oily and very salty food. Use mild warming spices like cumin, coriander and fennel rather than chilli, and keep sweets and dairy small. <Link href="/blog/pitta-kapha-dosha" className="text-[#C97F3D] hover:underline">Pitta-Kapha guide</Link></li>
                <li><span className="font-medium text-foreground">Vata-Kapha diet:</span> warm and lightly spiced. Both doshas are cold, so cooked meals, soups, ginger and black pepper suit both, while iced drinks and raw food suit neither. Add a little more oil when Vata is dry and anxious, and keep meals lighter when Kapha feels heavy. <Link href="/blog/vata-kapha-dosha" className="text-[#C97F3D] hover:underline">Vata-Kapha guide</Link></li>
              </ul>
            </div>
          </section>

          {/* How to start */}
          <section>
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-foreground mb-6">
              How to Start Without Overhauling Everything
            </h2>
            <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>
                Change one thing a week. Small changes stick; a full overhaul usually gets abandoned.
              </p>
              <ol className="list-decimal pl-6 space-y-2">
                <li><span className="font-medium text-foreground">Week 1:</span> make lunch your main meal.</li>
                <li><span className="font-medium text-foreground">Week 2:</span> add the warming or cooling spices that suit your dosha.</li>
                <li><span className="font-medium text-foreground">Week 3:</span> swap one cold or raw habit, such as a morning smoothie, for something warm.</li>
                <li><span className="font-medium text-foreground">Week 4:</span> settle into consistent meal times.</li>
              </ol>
              <p>
                After about four weeks most people find this way of eating becomes automatic, because digestion and energy feel steadier.
              </p>
            </div>
          </section>

          {/* Common mistakes */}
          <section>
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-foreground mb-6">
              Common Mistakes
            </h2>
            <ul className="list-disc pl-6 space-y-3 text-lg leading-relaxed text-muted-foreground">
              <li><span className="font-medium text-foreground">Changing everything at once.</span> It leads to overwhelm and giving up.</li>
              <li><span className="font-medium text-foreground">Ignoring timing.</span> The right food at the wrong time often does not help. A large salad suits Pitta, but not at 8pm when digestion is weak.</li>
              <li><span className="font-medium text-foreground">Ignoring individual variation.</span> The dosha guidelines are starting points, not absolute rules, and two people of the same type can tolerate different foods.</li>
              <li><span className="font-medium text-foreground">Making it rigid.</span> Ayurvedic eating is about understanding what supports your body, not about losing the enjoyment of food.</li>
            </ul>
          </section>

          {/* FAQ */}
          <section id="faq">
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-foreground mb-6">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-serif text-xl text-foreground mb-2">What does eating for your dosha mean?</h3>
                <p className="text-muted-foreground leading-relaxed">It means matching your food to your constitution using the rule that like increases like and opposites balance. Vata types favour warm, oily, grounding food, Pitta types favour cooling, calming food, and Kapha types favour light, warm, stimulating food.</p>
              </div>
              <div>
                <h3 className="font-serif text-xl text-foreground mb-2">How do I know which dosha to eat for?</h3>
                <p className="text-muted-foreground leading-relaxed">Start with your dominant dosha from a constitution assessment, then adjust for what is currently aggravated. Most people are a blend, so you eat mainly for your lead dosha while easing whichever one is flaring right now.</p>
              </div>
              <div>
                <h3 className="font-serif text-xl text-foreground mb-2">What should each dosha avoid eating?</h3>
                <p className="text-muted-foreground leading-relaxed">Vata is aggravated by cold, dry, raw food; Pitta by spicy, sour, fried and salty food; and Kapha by heavy, oily, sweet and cold food. Cutting the biggest aggravator usually helps faster than adding new foods.</p>
              </div>
              <div>
                <h3 className="font-serif text-xl text-foreground mb-2">Do I have to follow the dosha diet perfectly?</h3>
                <p className="text-muted-foreground leading-relaxed">No. The guidelines are starting points, not rigid rules. Timing, consistency and enjoying your food matter as much as the exact list, so aim for the general direction rather than perfection.</p>
              </div>
            </div>
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
          </section>

          {/* Supporting Articles */}
          <section className="border-t border-[#E0D5C5] pt-12">
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-foreground mb-8">
              Related Nutrition Guides
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-4 pb-4 border-b border-[#E0D5C5]">
                <div className="flex-1">
                  <h3 className="font-medium text-foreground mb-2">
                    <Link href="/blog/ayurvedic-tea-guide" className="text-[#C97F3D] hover:underline">
                      Ayurvedic Tea: The Best Teas for Your Dosha
                    </Link>
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Which herbal teas suit Vata, Pitta and Kapha, where black and green tea fit, and how to brew a cup.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 pb-4 border-b border-[#E0D5C5]">
                <div className="flex-1">
                  <h3 className="font-medium text-foreground mb-2">
                    <Link href="/blog/ayurvedic-seasonal-eating" className="text-[#C97F3D] hover:underline">
                      Ayurvedic Seasonal Eating
                    </Link>
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Learn how to align your diet with each season for optimal digestion and health.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 pb-4 border-b border-[#E0D5C5]">
                <div className="flex-1">
                  <h3 className="font-medium text-foreground mb-2">
                    <Link href="/blog/ayurvedic-gut-health" className="text-[#C97F3D] hover:underline">
                      How to Improve Digestion Naturally: The Ayurvedic Guide
                    </Link>
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Digestion is the foundation of all health in Ayurveda. Here is the complete protocol for restoring and maintaining strong agni across your lifespan.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 pb-4 border-b border-[#E0D5C5]">
                <div className="flex-1">
                  <h3 className="font-medium text-foreground mb-2">
                    <Link href="/blog/food-combining-principles" className="text-[#C97F3D] hover:underline">
                      Food Combining: The Ayurvedic Principles of Compatible Foods
                    </Link>
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Learn which food combinations support clean digestion and which create stress.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="bg-[#F0EBE2] rounded-lg p-8 md:p-12 text-center mt-12">
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-foreground mb-4">
              Not Sure What Your Dosha Is?
            </h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Take our free dosha quiz to discover your constitutional type and get personalized recommendations for diet, lifestyle, and wellness practices.
            </p>
            <Link 
              href="/quiz" 
              className="inline-block bg-[#2A1F14] text-[#F5F0E8] px-8 py-3 rounded-lg font-medium hover:bg-[#1F1710] transition-colors"
            >
              Take the Free Dosha Quiz
            </Link>
          </section>
        </div>
      </article>

      <Footer />
    </main>
  )
}
