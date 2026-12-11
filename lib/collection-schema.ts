// JSON-LD for listing pages (/blog, /journal, /blog/category/*).
// Rampify flagged these as "Wrong Schema Type": they only carried the site-wide
// Organization + WebSite graph. A listing page is a CollectionPage whose main
// entity is the ItemList of what it links to.

import { isNoindexSlug } from "@/lib/seo"

const SITE = "https://www.doshaflow.com"

export type ListItem = { name: string; url: string }

export function postListItems(posts: { slug: string; title: string }[]): ListItem[] {
  return posts
    .filter((post) => !isNoindexSlug(post.slug))
    .map((post) => ({ name: post.title, url: `${SITE}/blog/${post.slug}` }))
}

export function collectionPageJsonLd({
  name,
  description,
  url,
  items,
}: {
  name: string
  description: string
  url: string
  items: ListItem[]
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#collection`,
    name,
    description,
    url,
    isPartOf: { "@id": `${SITE}/#website` },
    publisher: { "@id": `${SITE}/#organization` },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        url: item.url,
      })),
    },
  }
}

// Escapes "<" so a title can never close the script tag early.
export function jsonLdString(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}
