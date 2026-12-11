import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { getAllPosts } from "@/lib/posts"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { collectionPageJsonLd, jsonLdString, postListItems } from "@/lib/collection-schema"

export const metadata = {
  title: "Retreat Journal — Dispatches from Bengaluru | DoshaFlow",
  description: "A day-by-day journal from a traditional Ayurvedic retreat in Bengaluru, India: the treatments, the food, the doctors, and what the cleanse is really like.",
  openGraph: {
    title: "Retreat Journal — Dispatches from Bengaluru | DoshaFlow",
    description: "A day-by-day journal from a traditional Ayurvedic retreat in Bengaluru, India: the treatments, the food, the doctors, and what the cleanse is really like.",
    type: "website",
    url: "https://www.doshaflow.com/journal",
  },
  alternates: { canonical: "https://www.doshaflow.com/journal" },
}

export default function JournalPage() {
  const journalPosts = getAllPosts()
    .filter((post) => post.category === "Retreat Journal")
    .sort((a, b) => {
      // Extract day number from slug (e.g., "retreat-day-3" -> 3)
      const dayA = parseInt(a.slug.match(/\d+/)?.[0] || "0")
      const dayB = parseInt(b.slug.match(/\d+/)?.[0] || "0")
      return dayB - dayA // Reverse order to show newest first
    })

  const collectionJsonLd = collectionPageJsonLd({
    name: metadata.title,
    description: metadata.description,
    url: "https://www.doshaflow.com/journal",
    items: postListItems(journalPosts),
  })

  return (
    <main className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(collectionJsonLd) }} />
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block px-4 py-1.5 bg-[#C97F3D]/10 text-[#C97F3D] text-xs font-medium tracking-widest uppercase rounded-full mb-6">
            From the Retreat
          </span>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
            Retreat Journal
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Dispatches from an Ayurvedic retreat in Bengaluru, India.
          </p>
        </div>
      </section>

      {/* Journal Posts Grid */}
      <section className="pb-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {journalPosts.map((post) => (
              <article
                key={post.slug}
                className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 focus-within:shadow-lg focus-within:shadow-primary/5"
              >
                <div className="p-6">
                  <time className="text-sm text-muted-foreground">
                    {post.date}
                  </time>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="block focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary rounded"
                  >
                    <h2 className="font-serif text-xl text-foreground mt-2 mb-3 group-hover:text-primary transition-colors">
                      {post.title}
                    </h2>
                  </Link>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {post.excerpt}
                  </p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#C97F3D] hover:gap-3 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary rounded"
                  >
                    Read more
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
