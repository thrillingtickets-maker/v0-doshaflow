import { getPostBySlug, getAllPosts } from "@/lib/posts"
import { Navigation } from "@/components/navigation"
import { ArticleHero } from "@/components/article-hero"
import { ArticleEmailCapture } from "@/components/article-email-capture"
import { ArticleQuizCta } from "@/components/article-quiz-cta"
import { QuizCta } from "@/components/QuizCta"
import { SourcesEvidence } from "@/components/sources-evidence"
import { getArticleSources } from "@/lib/article-sources"
import { quizHrefForArticle } from "@/lib/analytics"
import { highlightMap } from "@/lib/article-colors"
import { processArticleContent, splitArticleIntro } from "@/lib/process-article-content"
import { calculateReadingTime, formatReadingTime } from "@/lib/reading-time"
import { parsePostDate, formatPostDate } from "@/lib/dates"
import { postLastModified } from "@/lib/post-lastmod"
import { getContentImages } from "@/lib/content-images"
import { isNoindexSlug } from "@/lib/seo"
import { RelatedReading } from "@/components/related-reading"
import { RetreatDayGlance, RetreatDayPager } from "@/components/retreat-day-nav"
import { ArrowLeft } from "lucide-react"
import { notFound } from "next/navigation"
import Link from "next/link"

// Slugs rendered by their own app/blog/<slug>/page.tsx. If these were prerendered
// here too, Vercel would serve this route's static HTML over the dedicated page.
const DEDICATED_ROUTE_SLUGS = new Set([
  "why-you-wake-up-at-3am",
  "stress-hair-loss-ayurveda",
  "shatavari-benefits",
  "dopamine-detox-vs-ayurveda",
])

export async function generateStaticParams() {
  const posts = getAllPosts()
  return posts
    .filter((post) => !DEDICATED_ROUTE_SLUGS.has(post.slug))
    .map((post) => ({
      slug: post.slug,
    }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  
  if (!post) {
    return {
      title: "Post Not Found | DoshaFlow",
    }
  }

  const title = post.seoTitle || `${post.title} | DoshaFlow Blog`
  const description = post.seoDescription || post.excerpt
  const url = `https://www.doshaflow.com/blog/${slug}`
  const firstPhoto = getContentImages(post.content)[0]
  const images = post.heroImage
    ? [post.heroImage]
    : firstPhoto
      ? [{ url: firstPhoto.url, alt: firstPhoto.alt, width: firstPhoto.width, height: firstPhoto.height }]
      : ["/opengraph-image"]

  return {
    title,
    description,
    alternates: { canonical: url },
    ...(isNoindexSlug(slug) ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title,
      description,
      url,
      type: "article",
      siteName: "DoshaFlow",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images,
    },
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) {
    notFound()
  }
  
  const highlightWord = highlightMap[slug]
  const readingTime = calculateReadingTime(post.content)
  const quizHref = quizHrefForArticle(slug)
  const { intro, body } = splitArticleIntro(
    processArticleContent(post.content).replaceAll('href="/quiz"', `href="${quizHref}"`),
  )

  const url = `https://www.doshaflow.com/blog/${slug}`
  const datePublished = new Date(parsePostDate(post.date)).toISOString()
  const lastmod = postLastModified[slug]
  const contentImages = getContentImages(post.content)
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.seoDescription || post.excerpt,
    datePublished,
    dateModified: lastmod ? new Date(lastmod).toISOString() : datePublished,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    author: {
      "@type": "Person",
      name: "Alex Osborne",
      url: "https://www.doshaflow.com/founder",
    },
    publisher: {
      "@type": "Organization",
      name: "DoshaFlow",
      "@id": "https://www.doshaflow.com/#organization",
    },
    ...(contentImages.length > 0 && {
      image: contentImages.map((img) => ({
        "@type": "ImageObject",
        url: img.url,
        contentUrl: img.url,
        ...(img.width && { width: img.width }),
        ...(img.height && { height: img.height }),
        caption: img.caption ?? img.alt,
        description: img.alt,
        creator: { "@type": "Person", name: "Alex Osborne" },
        creditText: "Alex Osborne",
        copyrightNotice: "DoshaFlow",
        license: "https://www.doshaflow.com/terms#intellectual-property",
        acquireLicensePage: "https://www.doshaflow.com/contact",
      })),
    }),
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.doshaflow.com" },
      post.category === "Retreat Journal"
        ? { "@type": "ListItem", position: 2, name: "Retreat Journal", item: "https://www.doshaflow.com/journal" }
        : { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.doshaflow.com/blog" },
      { "@type": "ListItem", position: 3, name: post.title, item: url },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([articleSchema, breadcrumbSchema]) }}
      />
      <Navigation />
      <main style={{ minHeight: "100vh", backgroundColor: "#fdf8f3" }}>
      <ArticleHero
        title={post.title}
        category={post.category}
        date={post.date}
        highlightWord={highlightWord}
        heroImage={post.heroImage}
        heroImageAlt={post.heroImageAlt}
      />
      <article style={{ paddingBottom: "96px" }}>
        <div style={{ maxWidth: "680px", margin: "0 auto", padding: "0 24px" }}>
          {/* Hero to Body Transition */}
          <div style={{ paddingTop: "56px", paddingBottom: "40px", borderBottom: "1px solid #e8d9c5", marginBottom: "48px" }}>
            {/* Metadata with Reading Time */}
            <div style={{ display: "flex", gap: "24px", flexWrap: "wrap", fontSize: "14px", color: "#8a7a5a", marginBottom: "28px" }}>
              <span>{formatPostDate(post.date)}</span>
              <span>{formatReadingTime(readingTime)}</span>
            </div>
            
            {/* Optional Dek / Subheadline */}
            {post.dek && (
              <div style={{
                fontSize: "18px",
                lineHeight: 1.75,
                color: "#5a5a5a",
                fontWeight: 500,
                marginTop: "20px",
                maxWidth: "720px"
              }}>
                {post.dek}
              </div>
            )}
          </div>

          {/* Back Link */}
          <Link
            href="/blog"
            style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "#8a7a5a", fontSize: "14px", marginBottom: "40px", textDecoration: "none", cursor: "pointer" }}
          >
            <ArrowLeft size={16} />
            Back to Blog
          </Link>

          {/* Retreat Journal entries: where this day sits in the 14 */}
          <RetreatDayGlance slug={slug} />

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

            /* Founder article styled components */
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

            /* Enhanced visual styling for all article elements */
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

            /* Add subtle background to blockquotes with left border */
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

            /* Subtle accent for intro paragraphs */
            article div p:first-of-type::first-letter {
              font-size: 1.2em;
              font-weight: 700;
              color: #c49a6c;
            }

            /* Enhanced list styling */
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

            /* Subtle background for strong emphasis within paragraphs */
            article div p strong {
              background: rgba(196, 154, 108, 0.08);
              padding: 2px 6px;
              border-radius: 3px;
              font-weight: 600;
            }

            /* Section dividers */
            article div > p:nth-of-type(3n) {
              margin-bottom: 40px;
              padding-bottom: 24px;
              border-bottom: 1px solid rgba(196, 154, 108, 0.15);
            }

            /* Enhanced code/technical elements if present */
            article div code {
              background: rgba(196, 154, 108, 0.08);
              padding: 2px 6px;
              border-radius: 3px;
              font-family: 'Monaco', 'Courier New', monospace;
              font-size: 0.95em;
              color: #8A7660;
            }

            /* Table styling if present */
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

            @media (max-width: 640px) {
              article div table {
                display: block;
                max-width: 100%;
                overflow-x: auto;
                -webkit-overflow-scrolling: touch;
              }
              article div table th,
              article div table td {
                padding: 10px 12px;
                min-width: 120px;
              }
            }

            /* Stat callout styling if present */
            article div .stat-callout {
              display: flex;
              flex-direction: column;
              gap: 6px;
              margin: 32px 0;
              padding: 24px 28px;
              background: rgba(196, 154, 108, 0.08);
              border-left: 3px solid #c49a6c;
              border-radius: 4px;
            }

            article div .stat-number {
              font-family: Lora, serif;
              font-size: 42px;
              line-height: 1.05;
              font-weight: 600;
              color: #2c1a0e;
            }

            article div .stat-label {
              font-size: 15px;
              line-height: 1.5;
              color: #8a7660;
            }

            @media (max-width: 640px) {
              article div .stat-callout { padding: 20px 22px; }
              article div .stat-number { font-size: 32px; }
            }

            /* Responsive inline SVG (e.g. charts) */
            article svg {
              max-width: 100%;
              height: auto;
              display: block;
            }

            /* Definition list styling */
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

            /* Add visual separation between major sections */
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
          <ArticleQuizCta sourceSlug={slug} />

          {body && (
            <div
              className="article-body-continued"
              style={{ color: "#2c1a0e", lineHeight: 1.85 }}
              dangerouslySetInnerHTML={{ __html: body }}
            />
          )}

          <RetreatDayPager slug={slug} />

          <SourcesEvidence sources={getArticleSources(slug)} />

          <QuizCta sourceSlug={slug} />

          {/* Email Capture Section - near end, before related reading */}
          <ArticleEmailCapture articleTitle={post.title} />

          {/* Related Reading Section */}
          <RelatedReading currentSlug={slug} />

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
