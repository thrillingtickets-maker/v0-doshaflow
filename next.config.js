/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        // Any host other than the production domain (e.g. *.vercel.app previews)
        // must never be indexed.
        source: '/:path*',
        missing: [{ type: 'host', value: 'www.doshaflow.com' }],
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
    ]
  },
  async redirects() {
    return [
      ...[
        'tulsi-benefits',
        'turmeric-benefits',
        'ginger-benefits',
        'cumin-benefits',
        'cardamom-benefits',
        'fennel-benefits',
        'amla-benefits',
        'moringa-benefits',
        'neem-benefits',
        'what-are-adaptogens',
        'best-spices-for-digestion',
        'ghee-benefits-ayurveda',
        'kitchari-benefits',
      ].map((slug) => ({
        source: `/blog/${slug}`,
        destination: '/blog/ayurvedic-herbs-guide',
        permanent: true,
      })),
      ...['mens-guide-to-ashwagandha', 'ashwagandha-vs-brahmi'].map((slug) => ({
        source: `/blog/${slug}`,
        destination: '/blog/ashwagandha-benefits',
        permanent: true,
      })),
      {
        source: '/blog/how-to-improve-digestion-naturally',
        destination: '/blog/ayurvedic-gut-health',
        permanent: true,
      },
      {
        source: '/blog/ayurvedic-sleep-hygiene',
        destination: '/blog/how-to-fix-sleep-schedule',
        permanent: true,
      },
      {
        source: '/blog/mens-sleep-guide-ayurveda',
        destination: '/blog/how-to-fix-sleep-schedule',
        permanent: true,
      },
      {
        source: '/blog/vata-anxiety-guide',
        destination: '/blog/ayurveda-for-anxiety',
        permanent: true,
      },
      {
        source: '/blog/ayurveda-for-sobriety',
        destination: '/blog/ayurveda-alcohol-recovery',
        permanent: true,
      },
      {
        source: '/blog/ayurveda-for-jet-lag',
        destination: '/blog/ayurveda-for-travel',
        permanent: true,
      },
      {
        source: '/blog/ayurveda-depression-anxiety',
        destination: '/blog/ayurveda-for-anxiety',
        permanent: true,
      },
      {
        source: '/blog/ayurveda-for-libido',
        destination: '/blog/ayurveda-sex',
        permanent: true,
      },
      {
        source: '/blog/ayurveda-for-menopause',
        destination: '/blog/ayurveda-hormones-symptoms',
        permanent: true,
      },
      {
        source: '/blog/heart-health-circulation',
        destination: '/blog/ayurveda-aging',
        permanent: true,
      },
      {
        source: '/blog/liver-detoxification',
        destination: '/blog/ayurvedic-spring-cleanse',
        permanent: true,
      },
      {
        source: '/blog/abhyanga-daily-oil-massage',
        destination: '/blog/abhyanga-benefits',
        permanent: true,
      },
      {
        source: '/blog/day-3-my-body-is-detoxing',
        destination: '/blog/retreat-day-3',
        permanent: true,
      },
      {
        source: '/blog/day-3-detox-mood-steps',
        destination: '/blog/retreat-day-3',
        permanent: true,
      },
      {
        source: '/blog/i-have-no-energy',
        destination: '/blog/why-you-feel-tired-all-the-time',
        permanent: true,
      },
      // Redirect /doshas/* to the correct route (e.g., /doshas/vata -> /vata)
      {
        source: '/doshas/vata',
        destination: '/vata',
        permanent: true,
      },
      {
        source: '/doshas/pitta',
        destination: '/pitta',
        permanent: true,
      },
      {
        source: '/doshas/kapha',
        destination: '/kapha',
        permanent: true,
      },
      {
        source: '/blog/alcohol-and-ayurveda',
        destination: '/blog/ayurveda-alcohol',
        permanent: true,
      },
      {
        source: '/blog/alcohol-ayurveda',
        destination: '/blog/ayurveda-alcohol',
        permanent: true,
      },
      {
        source: '/for-men',
        destination: '/ayurveda-for-men',
        permanent: true,
      },
      {
        source: '/for-women',
        destination: '/ayurveda-for-women',
        permanent: true,
      },
      {
        source: '/blog/traveling-the-ayurvedic-way',
        destination: '/blog/ayurveda-for-travel',
        permanent: true,
      },
      {
        source: '/blog/best-ayurvedic-tea',
        destination: '/blog/ayurvedic-tea-guide',
        permanent: true,
      },
      {
        source: '/blog/best-ayurvedic-tea-for-sleep',
        destination: '/blog/best-ayurvedic-tea-sleep',
        permanent: true,
      },
      {
        source: '/blog/can-stress-cause-hair-loss',
        destination: '/blog/stress-hair-loss-ayurveda',
        permanent: true,
      },
      {
        source: '/blog/why-do-i-wake-up-at-3am',
        destination: '/blog/why-you-wake-up-at-3am',
        permanent: true,
      },
      {
        source: '/blog/dopamine-exhaustion-ayurveda',
        destination: '/blog/dopamine-detox-vs-ayurveda',
        permanent: true,
      },
      {
        source: '/blog/honest-beginners-guide-ayurveda-2026',
        destination: '/blog/ayurveda-beginners-guide',
        permanent: true,
      },
      {
        source: '/blog/alcohol-and-sleep',
        destination: '/blog/ayurveda-alcohol',
        permanent: true,
      },
      {
        source: '/blog/not-losing-weight-calorie-deficit',
        destination: '/blog/ayurvedic-weight-loss',
        permanent: true,
      },
      {
        source: '/blog/is-ayurveda-safe-heavy-metals',
        destination: '/blog/ayurvedic-herb-safety',
        permanent: true,
      },
      {
        source: '/blog/brahmi-benefits',
        destination: '/blog/ashwagandha-benefits',
        permanent: true,
      },
      {
        source: '/blog/ashwagandha-burnout',
        destination: '/blog/ashwagandha-benefits',
        permanent: true,
      },
      {
        source: '/blog/ayurveda-hormonal-balance',
        destination: '/blog/ayurveda-hormones-symptoms',
        permanent: true,
      },
      {
        source: '/blog/ayurveda-burnout',
        destination: '/blog/nervous-system-burnout',
        permanent: true,
      },
      {
        source: '/blog/ayurveda-nervous-system-burnout',
        destination: '/blog/nervous-system-burnout',
        permanent: true,
      },
      {
        source: '/blog/nervous-system-healing',
        destination: '/blog/nervous-system-regulation-ayurveda',
        permanent: true,
      },
      {
        source: '/blog/pitta-cooling-protocol',
        destination: '/blog/signs-of-pitta-imbalance',
        permanent: true,
      },
      {
        source: '/blog/kapha-spring-detox',
        destination: '/blog/ayurvedic-spring-cleanse',
        permanent: true,
      },
      {
        source: '/blog/vata-winter-grounding',
        destination: '/blog/vata-diet-plan',
        permanent: true,
      },
      {
        source: '/blog/ayurvedic-blood-cleansing',
        destination: '/blog/ayurvedic-spring-cleanse',
        permanent: true,
      },
      {
        source: '/blog/bone-broth-ayurveda',
        destination: '/blog/ayurveda-meat-fish',
        permanent: true,
      },
      {
        source: '/blog/ayurvedic-fasting-protocols',
        destination: '/blog/ayurveda-intermittent-fasting',
        permanent: true,
      },
      {
        source: '/blog/digestive-agni-fire',
        destination: '/blog/ayurvedic-gut-health',
        permanent: true,
      },
      {
        source: '/blog/triphala-complete-guide',
        destination: '/blog/triphala-benefits',
        permanent: true,
      },
      {
        source: '/blog/nadi-shodhana-pranayama',
        destination: '/blog/pranayama-for-anxiety',
        permanent: true,
      },
      {
        source: '/blog/ayurvedic-face-reading',
        destination: '/blog/vata-pitta-kapha-explained',
        permanent: true,
      },
      {
        source: '/blog/energy-work-chakras',
        destination: '/blog/ayurveda-beginners-guide',
        permanent: true,
      },
      {
        source: '/blog/water-types-hydration',
        destination: '/blog/ayurveda-ice-water',
        permanent: true,
      },
      {
        source: '/blog/morning-routine-ritual',
        destination: '/blog/ayurvedic-morning-routine',
        permanent: true,
      },
      {
        source: '/blog/evening-wind-down',
        destination: '/blog/how-to-fix-sleep-schedule',
        permanent: true,
      },
      {
        source: '/blog/meditation-types-dosha',
        destination: '/blog/ayurveda-for-stress',
        permanent: true,
      },
      {
        source: '/blog/stress-response-system',
        destination: '/blog/how-to-calm-your-nervous-system',
        permanent: true,
      },
      {
        source: '/blog/ama-accumulation-prevention',
        destination: '/blog/ayurvedic-gut-health',
        permanent: true,
      },
      {
        source: '/blog/herbal-cooking-spices',
        destination: '/blog/ayurvedic-herbs-guide',
        permanent: true,
      },
      {
        source: '/blog/protein-sources-doshas',
        destination: '/dosha-diets',
        permanent: true,
      },
      {
        source: '/blog/fat-soluble-vitamins',
        destination: '/blog/ayurvedic-herbs-guide',
        permanent: true,
      },
      {
        source: '/blog/mineral-deficiencies-signs',
        destination: '/blog/why-you-feel-tired-all-the-time',
        permanent: true,
      },
      {
        source: '/blog/sugar-metabolism-doshas',
        destination: '/blog/kapha-diet-plan',
        permanent: true,
      },
      {
        source: '/blog/ayurveda-gut-health',
        destination: '/blog/ayurvedic-gut-health',
        permanent: true,
      },
      {
        source: '/blog/gut-microbiome-ayurveda',
        destination: '/blog/ayurvedic-gut-health',
        permanent: true,
      },
      {
        source: '/blog/leaky-gut-recovery',
        destination: '/blog/ayurvedic-gut-health',
        permanent: true,
      },
      {
        source: '/blog/food-sensitivities-ama',
        destination: '/blog/food-combining-principles',
        permanent: true,
      },
      {
        source: '/blog/skin-health-digestion',
        destination: '/blog/ayurvedic-skin-guide',
        permanent: true,
      },
      {
        source: '/blog/acne-root-causes',
        destination: '/blog/ayurvedic-skin-guide',
        permanent: true,
      },
      {
        source: '/blog/eczema-psoriasis-protocol',
        destination: '/blog/ayurvedic-skin-guide',
        permanent: true,
      },
      {
        source: '/blog/hair-health-vitality',
        destination: '/blog/ayurveda-for-hair-loss',
        permanent: true,
      },
      {
        source: '/blog/nail-health-diagnosis',
        destination: '/blog/vata-pitta-kapha-explained',
        permanent: true,
      },
      {
        source: '/blog/eye-health-vision',
        destination: '/blog/signs-of-pitta-imbalance',
        permanent: true,
      },
      {
        source: '/blog/joint-mobility-aging',
        destination: '/blog/ayurveda-inflammation',
        permanent: true,
      },
      {
        source: '/blog/muscle-building-nourishment',
        destination: '/blog/ayurveda-exercise',
        permanent: true,
      },
      {
        source: '/blog/bone-density-osteoporosis',
        destination: '/blog/ayurveda-aging',
        permanent: true,
      },
      {
        source: '/blog/lung-respiratory-health',
        destination: '/blog/ayurveda-for-immunity',
        permanent: true,
      },
      {
        source: '/blog/kidney-bladder-water',
        destination: '/blog/ayurveda-ice-water',
        permanent: true,
      },
      {
        source: '/blog/lymphatic-drainage',
        destination: '/blog/ayurveda-for-immunity',
        permanent: true,
      },
      {
        source: '/blog/hormone-balance-fertility',
        destination: '/blog/ayurveda-hormones-symptoms',
        permanent: true,
      },
      {
        source: '/blog/mens-sexual-vitality',
        destination: '/blog/ayurveda-sex',
        permanent: true,
      },
      {
        source: '/blog/female-cycle-support',
        destination: '/blog/ayurveda-pms',
        permanent: true,
      },
      {
        source: '/blog/birth-recovery-postpartum',
        destination: '/ayurveda-for-women',
        permanent: true,
      },
      {
        source: '/blog/menopause-transition',
        destination: '/blog/ayurveda-hormones-symptoms',
        permanent: true,
      },
      {
        source: '/blog/vata-dosha-guide',
        destination: '/vata',
        permanent: true,
      },
      {
        source: '/blog/pitta-dosha-guide',
        destination: '/pitta',
        permanent: true,
      },
      {
        source: '/blog/kapha-dosha-guide',
        destination: '/kapha',
        permanent: true,
      },
      {
        source: '/blog/ayurveda-for-men',
        destination: '/ayurveda-for-men',
        permanent: true,
      },
      {
        source: '/blog/ayurveda-for-women',
        destination: '/ayurveda-for-women',
        permanent: true,
      },
      {
        source: '/blog/ayurveda-for-gut-health',
        destination: '/blog/ayurvedic-gut-health',
        permanent: true,
      },
      {
        source: '/blog/signs-of-high-cortisol',
        destination: '/blog/high-cortisol-symptoms',
        permanent: true,
      },
      {
        source: '/blog/ayurveda-cortisol-stress',
        destination: '/blog/how-to-reduce-cortisol-naturally',
        permanent: true,
      },
      {
        source: '/blog/ayurvedic-anti-ageing',
        destination: '/blog/ayurveda-aging',
        permanent: true,
      },
      {
        source: '/blog/ayurveda-energy',
        destination: '/blog/why-you-feel-tired-all-the-time',
        permanent: true,
      },
      {
        source: '/blog/aging-gracefully',
        destination: '/blog/ayurveda-aging',
        permanent: true,
      },
      {
        // /journal is the Retreat Journal listing; the category page listed the same posts.
        source: '/blog/category/retreat-journal',
        destination: '/journal',
        permanent: true,
      },
      {
        source: '/journal/retreat-day-:day',
        destination: '/blog/retreat-day-:day',
        permanent: true,
      },
      {
        source: '/blog/ayurveda-for-sleep',
        destination: '/blog/ayurveda-for-insomnia',
        permanent: true,
      },
      {
        source: '/blog/cant-sleep-when-exhausted',
        destination: '/blog/ayurveda-for-insomnia',
        permanent: true,
      },
      {
        source: '/blog/i-cant-lose-weight',
        destination: '/blog/ayurvedic-weight-loss',
        permanent: true,
      },
      {
        source: '/blog/building-doshaflow-safety-sourcing-personalization',
        destination: '/blog/why-im-building-doshaflow',
        permanent: true,
      },
      {
        source: '/blog/burnout-vs-depression',
        destination: '/blog/nervous-system-burnout',
        permanent: true,
      },
      {
        source: '/blog/burnout-vs-depression-ayurveda',
        destination: '/blog/nervous-system-burnout',
        permanent: true,
      },
      {
        source: '/blog/digital-burnout-symptoms',
        destination: '/blog/how-to-calm-your-nervous-system',
        permanent: true,
      },
      {
        source: '/blog/how-to-buy-ayurvedic-supplements-safely',
        destination: '/blog/ayurvedic-herb-safety',
        permanent: true,
      },
      {
        source: '/blog/im-burned-out',
        destination: '/blog/nervous-system-burnout',
        permanent: true,
      },
      {
        source: '/blog/nervous-system-dysregulation-ayurveda',
        destination: '/blog/nervous-system-regulation-ayurveda',
        permanent: true,
      },
      {
        source: '/blog/nervous-system-reset-ayurveda',
        destination: '/blog/how-to-calm-your-nervous-system',
        permanent: true,
      },
      {
        source: '/blog/tired-but-wired-at-night',
        destination: '/blog/ayurveda-for-insomnia',
        permanent: true,
      },
      {
        source: '/blog/what-happens-ayurvedic-retreat-day-3',
        destination: '/blog/retreat-day-3',
        permanent: true,
      },
      {
        source: '/blog/what-western-wellness-gets-wrong-about-ayurveda',
        destination: '/blog/ayurveda-vs-western-medicine',
        permanent: true,
      },
      {
        source: '/blog/why-am-i-anxious-at-night',
        destination: '/blog/ayurveda-for-anxiety',
        permanent: true,
      },
      {
        source: '/blog/why-ashwagandha-burnout-modern',
        destination: '/blog/ashwagandha-benefits',
        permanent: true,
      },
      {
        source: '/blog/why-am-i-always-tired',
        destination: '/blog/why-you-feel-tired-all-the-time',
        permanent: true,
      },
      {
        source: '/blog/why-am-i-always-exhausted',
        destination: '/blog/why-you-feel-tired-all-the-time',
        permanent: true,
      },
      {
        source: '/blog/ayurveda-for-energy',
        destination: '/blog/why-you-feel-tired-all-the-time',
        permanent: true,
      },
      {
        source: '/blog/vata-nervous-system-running-on-empty',
        destination: '/blog/signs-of-vata-imbalance',
        permanent: true,
      },
      {
        source: '/blog/ayurvedic-gut-healing',
        destination: '/blog/ayurvedic-gut-health',
        permanent: true,
      },
      {
        source: '/blog/traveling-ayurvedic-way',
        destination: '/blog/ayurveda-for-travel',
        permanent: true,
      },
      {
        source: '/blog/vata-pacifying-foods',
        destination: '/blog/vata-diet-plan',
        permanent: true,
      },
      {
        source: '/blog/pitta-pacifying-foods',
        destination: '/blog/pitta-diet-plan',
        permanent: true,
      },
      {
        source: '/blog/kapha-pacifying-foods',
        destination: '/blog/kapha-diet-plan',
        permanent: true,
      },
      // Duplicate-content merges (Dec 2026): each page's unique sections now
      // live on the page it overlapped with.
      {
        source: '/blog/ayurveda-and-sex',
        destination: '/blog/ayurveda-sex',
        permanent: true,
      },
      {
        source: '/blog/best-tea-for-stress',
        destination: '/blog/best-ayurvedic-tea-anxiety',
        permanent: true,
      },
      {
        source: '/blog/eating-for-your-dosha',
        destination: '/dosha-diets',
        permanent: true,
      },
      // Unindexed-article merges (Dec 15, 2026): each page's unique sections
      // now live on the page it overlapped with. Last URL change before the
      // Feb 5, 2027 freeze ends; see docs/SEO-STATE.md.
      {
        source: '/blog/pitta-anger-sleep',
        destination: '/blog/signs-of-pitta-imbalance',
        permanent: true,
      },
      {
        source: '/blog/why-men-burn-out',
        destination: '/blog/nervous-system-burnout',
        permanent: true,
      },
      {
        source: '/blog/overstimulation-ayurveda',
        destination: '/blog/how-to-calm-your-nervous-system',
        permanent: true,
      },
      {
        source: '/blog/ayurveda-overthinking',
        destination: '/blog/ayurveda-for-anxiety',
        permanent: true,
      },
      {
        source: '/blog/ayurveda-for-focus',
        destination: '/blog/brain-fog-causes',
        permanent: true,
      },
      {
        source: '/blog/how-to-take-ashwagandha',
        destination: '/blog/ashwagandha-benefits',
        permanent: true,
      },
      {
        source: '/blog/ayurveda-cold-smoothies',
        destination: '/blog/ayurveda-ice-water',
        permanent: true,
      },
      {
        source: '/blog/ayurveda-hormones-women',
        destination: '/blog/ayurveda-hormones-symptoms',
        permanent: true,
      },
      {
        source: '/blog/immune-system-ojas',
        destination: '/blog/ayurveda-for-immunity',
        permanent: true,
      },
      {
        source: '/blog/ayurveda-for-longevity',
        destination: '/blog/ayurveda-aging',
        permanent: true,
      },
      {
        source: '/blog/kapha-weight-loss-guide',
        destination: '/blog/ayurvedic-weight-loss',
        permanent: true,
      },
      {
        source: '/blog/quiet-health-habits',
        destination: '/blog/ayurveda-no-time',
        permanent: true,
      },
      {
        source: '/blog/ayurveda-circadian-rhythm',
        destination: '/blog/ayurveda-no-time',
        permanent: true,
      },
      {
        source: '/blog/ayurveda-for-athletes',
        destination: '/blog/ayurveda-exercise',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig
