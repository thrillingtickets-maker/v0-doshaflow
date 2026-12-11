import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "The Dosha Kit: Your 7-Day Ayurvedic Reset | DoshaFlow",
  description:
    "A 7-day meal guide, 7 movement sessions and a daily routine built for your dosha. Instant download, $24, no subscription.",
  alternates: { canonical: "https://www.doshaflow.com/kit" },
  openGraph: {
    title: "The Dosha Kit: Your 7-Day Ayurvedic Reset | DoshaFlow",
    description:
      "A 7-day meal guide, 7 movement sessions and a daily routine built for your dosha. Instant download, $24, no subscription.",
    type: "website",
    url: "https://www.doshaflow.com/kit",
  },
}

export default function KitLayout({ children }: { children: React.ReactNode }) {
  return children
}
