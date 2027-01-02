import type { ArticleSource } from "@/components/sources-evidence"

/**
 * Verified sources per article slug. Add an entry only after checking it
 * against the original publication (title, journal, year, PubMed/DOI link).
 * Articles without an entry render no Sources & Evidence section.
 */
const CHANDRASEKHAR_2012: ArticleSource = {
  title:
    "A prospective, randomized double-blind, placebo-controlled study of safety and efficacy of a high-concentration full-spectrum extract of Ashwagandha root in reducing stress and anxiety in adults",
  journal: "Indian Journal of Psychological Medicine",
  year: 2012,
  pubmedUrl: "https://pubmed.ncbi.nlm.nih.gov/23439798/",
  evidenceNote:
    "Randomized controlled trial, 64 stressed adults, 60 days of 600 mg/day root extract. Reported a 27.9% reduction in serum cortisol and lower stress scores versus placebo. Single centre; extract supplied by the manufacturer.",
}

const SALVE_2019: ArticleSource = {
  title:
    "Adaptogenic and Anxiolytic Effects of Ashwagandha Root Extract in Healthy Adults: A Double-blind, Randomized, Placebo-controlled Clinical Study",
  journal: "Cureus",
  year: 2019,
  pubmedUrl: "https://pubmed.ncbi.nlm.nih.gov/32021735/",
  doiUrl: "https://doi.org/10.7759/cureus.6466",
  evidenceNote:
    "Randomized controlled trial, 60 stressed adults, 8 weeks at 250 or 600 mg/day. Serum cortisol and anxiety scores fell versus placebo at both doses. Small sample.",
}

const AMSTERDAM_2009: ArticleSource = {
  title:
    "A randomized, double-blind, placebo-controlled trial of oral Matricaria recutita (chamomile) extract therapy for generalized anxiety disorder",
  journal: "Journal of Clinical Psychopharmacology",
  year: 2009,
  pubmedUrl: "https://pubmed.ncbi.nlm.nih.gov/19593179/",
  evidenceNote:
    "Randomized controlled trial, 57 adults with mild to moderate generalized anxiety disorder, 8 weeks of chamomile extract capsules. Modest reduction in anxiety scores versus placebo. Used concentrated extract, not tea.",
}

const JAMSHIDI_COHEN_2017: ArticleSource = {
  title: "The Clinical Efficacy and Safety of Tulsi in Humans: A Systematic Review of the Literature",
  journal: "Evidence-Based Complementary and Alternative Medicine",
  year: 2017,
  pubmedUrl: "https://pubmed.ncbi.nlm.nih.gov/28400848/",
  doiUrl: "https://doi.org/10.1155/2017/9217567",
  evidenceNote:
    "Systematic review of 24 human studies. Reported favourable effects on stress, mood and metabolic markers with no significant adverse events, but most studies were small and few were high quality.",
}

const CADEGIANI_KATER_2016: ArticleSource = {
  title: "Adrenal fatigue does not exist: a systematic review",
  journal: "BMC Endocrine Disorders",
  year: 2016,
  pubmedUrl: "https://pubmed.ncbi.nlm.nih.gov/27557747/",
  doiUrl: "https://doi.org/10.1186/s12902-016-0128-4",
  evidenceNote:
    "Systematic review of 58 studies comparing cortisol profiles with fatigue. Found no consistent evidence that fatigue symptoms are caused by adrenal glands underproducing cortisol.",
}

const BJORNSSON_2020: ArticleSource = {
  title:
    "Ashwagandha-induced liver injury: A case series from Iceland and the US Drug-Induced Liver Injury Network",
  journal: "Liver International",
  year: 2020,
  pubmedUrl: "https://pubmed.ncbi.nlm.nih.gov/31991029/",
  doiUrl: "https://doi.org/10.1111/liv.14393",
  evidenceNote:
    "Case series of five people with liver injury linked to ashwagandha supplements. Injury was rare and resolved within 1 to 5 months after stopping in most cases. Shows the risk exists; does not show how common it is.",
}

const ALAMMAR_2019: ArticleSource = {
  title:
    "The impact of peppermint oil on the irritable bowel syndrome: a meta-analysis of the pooled clinical data",
  journal: "BMC Complementary and Alternative Medicine",
  year: 2019,
  pubmedUrl: "https://pubmed.ncbi.nlm.nih.gov/30654773/",
  doiUrl: "https://doi.org/10.1186/s12906-018-2409-0",
  evidenceNote:
    "Meta-analysis of 12 randomized trials with 835 adults with irritable bowel syndrome. Peppermint oil capsules improved abdominal pain and overall symptoms versus placebo. Studied concentrated oil capsules, not tea.",
}

const WU_2008: ArticleSource = {
  title: "Effects of ginger on gastric emptying and motility in healthy humans",
  journal: "European Journal of Gastroenterology and Hepatology",
  year: 2008,
  pubmedUrl: "https://pubmed.ncbi.nlm.nih.gov/18403946/",
  evidenceNote:
    "Randomized, double-blind crossover study in 24 healthy volunteers. 1.2 g of ginger in capsules sped up stomach emptying compared with placebo. Small study in healthy people, using capsules rather than tea.",
}

const VILJOEN_2014: ArticleSource = {
  title:
    "A systematic review and meta-analysis of the effect and safety of ginger in the treatment of pregnancy-associated nausea and vomiting",
  journal: "Nutrition Journal",
  year: 2014,
  pubmedUrl: "https://pubmed.ncbi.nlm.nih.gov/24642205/",
  doiUrl: "https://doi.org/10.1186/1475-2891-13-20",
  evidenceNote:
    "Systematic review of randomized trials. Ginger improved nausea symptoms compared with placebo, without a significant effect on vomiting. The authors rated the overall quality of evidence as low.",
}

const SAPER_2004: ArticleSource = {
  title: "Heavy metal content of ayurvedic herbal medicine products",
  journal: "JAMA",
  year: 2004,
  doiUrl: "https://doi.org/10.1001/jama.292.23.2868",
  evidenceNote:
    "Tested 70 Ayurvedic herbal products bought in Boston-area stores. 14 (20%) contained lead, mercury or arsenic, and each of those could exceed regulatory limits at the recommended dose.",
}

const SAPER_2008: ArticleSource = {
  title: "Lead, mercury, and arsenic in US- and Indian-manufactured Ayurvedic medicines sold via the Internet",
  journal: "JAMA",
  year: 2008,
  pubmedUrl: "https://pubmed.ncbi.nlm.nih.gov/18728265/",
  doiUrl: "https://doi.org/10.1001/jama.300.8.915",
  evidenceNote:
    "Tested 193 Ayurvedic products bought online. 20.7% contained lead, mercury or arsenic; rasa shastra products were more likely to (40.6% vs 17.1%). All metal-containing products exceeded at least one acceptable daily intake standard.",
}

const SHARMA_2018: ArticleSource = {
  title:
    "Efficacy and Safety of Ashwagandha Root Extract in Subclinical Hypothyroid Patients: A Double-Blind, Randomized Placebo-Controlled Trial",
  journal: "Journal of Alternative and Complementary Medicine",
  year: 2018,
  pubmedUrl: "https://pubmed.ncbi.nlm.nih.gov/28829155/",
  doiUrl: "https://doi.org/10.1089/acm.2017.0183",
  evidenceNote:
    "Randomized trial, 50 adults with subclinical hypothyroidism, 600 mg/day for 8 weeks. TSH fell and T3 and T4 rose versus placebo. Small, single-centre pilot study; shows ashwagandha can shift thyroid hormone levels.",
}

const PENNINKILAMPI_2017: ArticleSource = {
  title:
    "The association between consistent licorice ingestion, hypertension and hypokalaemia: a systematic review and meta-analysis",
  journal: "Journal of Human Hypertension",
  year: 2017,
  pubmedUrl: "https://pubmed.ncbi.nlm.nih.gov/28660884/",
  doiUrl: "https://doi.org/10.1038/jhh.2017.45",
  evidenceNote:
    "Meta-analysis of 18 studies (337 people). Regular licorice raised systolic blood pressure by about 5.5 mmHg and lowered blood potassium, even at modest doses.",
}

const ANG_LEE_2001: ArticleSource = {
  title: "Herbal medicines and perioperative care",
  journal: "JAMA",
  year: 2001,
  pubmedUrl: "https://pubmed.ncbi.nlm.nih.gov/11448284/",
  doiUrl: "https://doi.org/10.1001/jama.286.2.208",
  evidenceNote:
    "Review of herbs relevant to surgery and anaesthesia. Recommended stopping times range from 24 hours to at least 7 days depending on the herb, and doctors should ask every surgical patient about herbal use.",
}

const GBINIGIE_2016: ArticleSource = {
  title: "Effect of oil pulling in promoting oro dental hygiene: A systematic review of randomized clinical trials",
  journal: "Complementary Therapies in Medicine",
  year: 2016,
  pubmedUrl: "https://pubmed.ncbi.nlm.nih.gov/27261981/",
  evidenceNote:
    "Systematic review of five small randomized trials (160 people, 10 to 45 days). Evidence was limited and variably reported; several trials found no difference in plaque or gingival scores versus controls.",
}

const PENG_2022: ArticleSource = {
  title: "Effectiveness of Oil Pulling for Improving Oral Health: A Meta-Analysis",
  journal: "Healthcare (Basel)",
  year: 2022,
  pubmedUrl: "https://pubmed.ncbi.nlm.nih.gov/36292438/",
  doiUrl: "https://doi.org/10.3390/healthcare10101991",
  evidenceNote:
    "Meta-analysis of nine randomized trials. Oil pulling reduced salivary bacterial counts but showed no significant difference in plaque or gingival index scores. Authors call for more rigorous trials.",
}

const ASOKAN_2011: ArticleSource = {
  title: "Effect of oil pulling on halitosis and microorganisms causing halitosis: A randomized controlled pilot trial",
  journal: "Journal of Indian Society of Pedodontics and Preventive Dentistry",
  year: 2011,
  pubmedUrl: "https://pubmed.ncbi.nlm.nih.gov/21911944/",
  doiUrl: "https://doi.org/10.4103/0970-4388.84678",
  evidenceNote:
    "Pilot trial in 20 adolescents over 14 days. Sesame oil pulling improved breath scores about as much as chlorhexidine mouthwash. Very small sample.",
}

const HAMPSON_2013: ArticleSource = {
  title: "Altitude exposures during commercial flight: a reappraisal",
  journal: "Aviation, Space, and Environmental Medicine",
  year: 2013,
  url: "https://asma.kglmeridian.com/view/journals/asem/84/1/article-p27.xml",
  evidenceNote:
    "Measured cabin pressure on 207 commercial flights. Mean peak cabin altitude was about 6,341 ft, about 7,085 ft on flights over 750 miles; roughly 10% of flights exceeded 8,000 ft.",
}

const UK_CAA_PHYSIOLOGY: ArticleSource = {
  title: "Physiology of flight: guidance for health professionals",
  journal: "UK Civil Aviation Authority",
  url: "https://www.caa.co.uk/Passengers/Before-you-fly/Am-I-fit-to-fly/Guidance-for-health-professionals/Physiology-of-flight/",
  evidenceNote:
    "Regulator guidance. Cabin altitude is typically 5,000 to 7,500 ft and humidity 10 to 20%. The small drop in blood oxygen is well tolerated by healthy travellers, and low cabin humidity does not by itself cause dehydration.",
}

const EASTMAN_BURGESS_2009: ArticleSource = {
  title: "How To Travel the World Without Jet lag",
  journal: "Sleep Medicine Clinics",
  year: 2009,
  pubmedUrl: "https://pubmed.ncbi.nlm.nih.gov/20204161/",
  doiUrl: "https://doi.org/10.1016/j.jsmc.2009.02.006",
  evidenceNote:
    "Review of circadian research. Without intervention the body clock shifts roughly 1 to 1.5 hours a day, more slowly after eastward flights. Timed light exposure (morning after flying east, evening after flying west) and timed melatonin can speed adjustment.",
}

const HERXHEIMER_PETRIE_2002: ArticleSource = {
  title: "Melatonin for the prevention and treatment of jet lag",
  journal: "Cochrane Database of Systematic Reviews",
  year: 2002,
  pubmedUrl: "https://pubmed.ncbi.nlm.nih.gov/12076414/",
  doiUrl: "https://doi.org/10.1002/14651858.CD001520",
  evidenceNote:
    "Cochrane review of ten randomized trials. Melatonin taken near local bedtime reduced jet lag after flights crossing five or more time zones. Possible concerns for people with epilepsy or taking warfarin. Last searched 2008.",
}

const PETERSON_2017: ArticleSource = {
  title: "Therapeutic Uses of Triphala in Ayurvedic Medicine",
  journal: "Journal of Alternative and Complementary Medicine",
  year: 2017,
  pubmedUrl: "https://pubmed.ncbi.nlm.nih.gov/28696777/",
  doiUrl: "https://doi.org/10.1089/acm.2017.0083",
  evidenceNote:
    "Narrative review of triphala research. Describes laxative, antioxidant, anti-inflammatory and antibacterial activity, mostly from lab and animal work, with few human trials. Says the gut microbiome effects still need study. Two authors are linked to the Chopra Foundation.",
}

const BAJAJ_TANDON_2011: ArticleSource = {
  title:
    "The effect of Triphala and Chlorhexidine mouthwash on dental plaque, gingival inflammation, and microbial growth",
  journal: "International Journal of Ayurveda Research",
  year: 2011,
  pubmedUrl: "https://pubmed.ncbi.nlm.nih.gov/21897640/",
  doiUrl: "https://doi.org/10.4103/0974-7788.83188",
  evidenceNote:
    "Double-blind controlled trial in 1,431 children aged 8 to 12 over 9 months. A 0.6% triphala mouthwash reduced plaque and gum inflammation about as much as 0.1% chlorhexidine, while plain water did not. Children, not adults; groups started with uneven plaque scores.",
}

const SERBAN_2015: ArticleSource = {
  title:
    "Effect of sour tea (Hibiscus sabdariffa L.) on arterial hypertension: a systematic review and meta-analysis of randomized controlled trials",
  journal: "Journal of Hypertension",
  year: 2015,
  pubmedUrl: "https://pubmed.ncbi.nlm.nih.gov/25875025/",
  doiUrl: "https://doi.org/10.1097/HJH.0000000000000585",
  evidenceNote:
    "Meta-analysis of five randomized trials with 390 participants. Hibiscus lowered systolic blood pressure by about 7.6 mmHg and diastolic by about 3.5 mmHg on average. Small trials of varying quality.",
}

const NCCIH_LICORICE: ArticleSource = {
  title: "Licorice Root: Usefulness and Safety",
  journal: "National Center for Complementary and Integrative Health (NIH)",
  year: 2025,
  url: "https://www.nccih.nih.gov/health/licoriceroot",
  evidenceNote:
    "US government fact sheet. Glycyrrhizin in licorice root is linked to serious side effects in large amounts or with long-term use, and even small amounts in people with high blood pressure or heart or kidney conditions. Large amounts are unsafe in pregnancy.",
}

const NCCIH_AYURVEDA: ArticleSource = {
  title: "Ayurvedic Medicine: In Depth",
  journal: "National Center for Complementary and Integrative Health (NIH)",
  year: 2019,
  url: "https://www.nccih.nih.gov/health/ayurvedic-medicine-in-depth",
  evidenceNote:
    "US government overview. Warns that some Ayurvedic preparations may contain lead, mercury or arsenic in toxic amounts. Does not discuss triphala specifically.",
}

const MEDLINEPLUS_HYPOTHYROIDISM: ArticleSource = {
  title: "Hypothyroidism",
  journal: "MedlinePlus, US National Library of Medicine (NIH)",
  url: "https://medlineplus.gov/hypothyroidism.html",
  evidenceNote:
    "US government patient guide. Lists the common signs of an underactive thyroid, including tiredness, weight gain, trouble tolerating cold, constipation, dry skin and dry, thinning hair, and explains how it is diagnosed with blood tests.",
}

const MEDLINEPLUS_CORTISOL_TEST: ArticleSource = {
  title: "Cortisol Test",
  journal: "MedlinePlus, US National Library of Medicine (NIH)",
  year: 2024,
  url: "https://medlineplus.gov/lab-tests/cortisol-test/",
  evidenceNote:
    "US government patient guide, updated December 2024. Lists the signs of too much cortisol (Cushing syndrome), such as weight gain with thin arms and legs, a rounded face and easy bruising, and explains blood, 24-hour urine and saliva testing.",
}

const ACP_INSOMNIA_2016: ArticleSource = {
  title: "Management of Chronic Insomnia Disorder in Adults: A Clinical Practice Guideline From the American College of Physicians",
  journal: "Annals of Internal Medicine",
  year: 2016,
  pubmedUrl: "https://pubmed.ncbi.nlm.nih.gov/27136449/",
  evidenceNote:
    "Clinical practice guideline. Recommends cognitive behavioral therapy for insomnia (CBT-I) as the first treatment for adults with chronic insomnia, with medication considered through shared decision-making if CBT-I alone is not enough.",
}

const FDA_CAFFEINE: ArticleSource = {
  title: "Spilling the Beans: How Much Caffeine is Too Much?",
  journal: "US Food and Drug Administration",
  year: 2024,
  url: "https://www.fda.gov/consumers/consumer-updates/spilling-beans-how-much-caffeine-too-much",
  evidenceNote:
    "US government consumer guide. For most healthy adults, 400 mg of caffeine a day is not generally associated with negative effects; a 12-ounce cup of brewed coffee has about 113 to 247 mg. Lists signs of too much caffeine.",
}

const NCCIH_TURMERIC: ArticleSource = {
  title: "Turmeric: Usefulness and Safety",
  journal: "National Center for Complementary and Integrative Health (NIH)",
  year: 2025,
  url: "https://www.nccih.nih.gov/health/turmeric",
  evidenceNote:
    "US government fact sheet, updated April 2025. Not enough evidence to conclude turmeric or curcumin helps any health condition; early positive findings for knee osteoarthritis. Liver injury reported with high-absorption curcumin products; supplements may be unsafe in pregnancy.",
}

const MEDLINEPLUS_HEADACHE_DANGER: ArticleSource = {
  title: "Headaches: danger signs",
  journal: "MedlinePlus, US National Library of Medicine (NIH)",
  year: 2025,
  url: "https://medlineplus.gov/ency/patientinstructions/000424.htm",
  evidenceNote:
    "US government patient guide, reviewed October 2025. Lists the headache warning signs that need emergency care, such as a sudden explosive or worst-ever headache, or headache with fever and stiff neck, confusion, weakness or vision changes.",
}

const PEDRAZZI_2004: ArticleSource = {
  title: "Tongue-cleaning methods: a comparative clinical trial employing a toothbrush and a tongue scraper",
  journal: "Journal of Periodontology",
  year: 2004,
  pubmedUrl: "https://pubmed.ncbi.nlm.nih.gov/15341360/",
  evidenceNote: "Small clinical trial comparing a tongue scraper with a toothbrush for cleaning the tongue and reducing the sulfur compounds behind bad breath.",
}

const OUTHOUSE_2006: ArticleSource = {
  title: "Tongue scraping for treating halitosis",
  journal: "Cochrane Database of Systematic Reviews",
  year: 2006,
  doiUrl: "https://doi.org/10.1002/14651858.CD005519.pub2",
  evidenceNote: "Cochrane review by Outhouse and colleagues. Found tongue scrapers and cleaners had a small, short-term effect on bad breath, based on few, small trials.",
}

export const ARTICLE_SOURCES: Record<string, ArticleSource[]> = {
  "ashwagandha-benefits": [CHANDRASEKHAR_2012, SALVE_2019, BJORNSSON_2020],
  "adrenal-fatigue-ayurveda": [CADEGIANI_KATER_2016, CHANDRASEKHAR_2012, SALVE_2019],
  "how-to-reduce-cortisol-naturally": [CHANDRASEKHAR_2012, SALVE_2019, BJORNSSON_2020],
  "best-ayurvedic-tea-anxiety": [AMSTERDAM_2009, JAMSHIDI_COHEN_2017, CHANDRASEKHAR_2012, BJORNSSON_2020],
  "ayurvedic-tea-guide": [AMSTERDAM_2009, JAMSHIDI_COHEN_2017, VILJOEN_2014],
  "best-ayurvedic-tea-sleep": [AMSTERDAM_2009, CHANDRASEKHAR_2012],
  "best-tea-for-bloating": [ALAMMAR_2019, WU_2008, VILJOEN_2014],
  "best-tea-for-vata": [VILJOEN_2014, WU_2008, JAMSHIDI_COHEN_2017, AMSTERDAM_2009, CHANDRASEKHAR_2012],
  "best-tea-for-pitta": [SERBAN_2015, NCCIH_LICORICE, AMSTERDAM_2009],
  "triphala-benefits": [PETERSON_2017, BAJAJ_TANDON_2011, SAPER_2008, NCCIH_AYURVEDA],
  "ayurvedic-herb-safety": [SAPER_2004, SAPER_2008, SHARMA_2018, PENNINKILAMPI_2017, BJORNSSON_2020, ANG_LEE_2001],
  "oil-pulling-benefits": [PENG_2022, GBINIGIE_2016, ASOKAN_2011],
  "ayurveda-for-travel": [HAMPSON_2013, UK_CAA_PHYSIOLOGY, EASTMAN_BURGESS_2009, HERXHEIMER_PETRIE_2002],
  "kapha-diet-plan": [MEDLINEPLUS_HYPOTHYROIDISM],
  "high-cortisol-symptoms": [MEDLINEPLUS_CORTISOL_TEST],
  "ayurveda-for-insomnia": [ACP_INSOMNIA_2016],
  "ayurveda-coffee": [FDA_CAFFEINE],
  "ayurveda-inflammation": [NCCIH_TURMERIC],
  "ayurveda-for-headaches": [MEDLINEPLUS_HEADACHE_DANGER],
  "tongue-scraping-benefits": [PEDRAZZI_2004, OUTHOUSE_2006],
  "ayurveda-vs-western-medicine": [NCCIH_AYURVEDA],
}

export function getArticleSources(slug: string): ArticleSource[] {
  return ARTICLE_SOURCES[slug] ?? []
}
