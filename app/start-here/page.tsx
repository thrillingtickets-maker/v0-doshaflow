import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { StartHereHero } from "@/components/start-here-hero"
import { SymptomPathways } from "@/components/symptom-pathways"
import { StartHereEditorials } from "@/components/start-here-editorials"
import { WhyAyurvedaHelped } from "@/components/why-ayurveda-helped"
import { EmailCapture } from "@/components/email-capture"

export const metadata: Metadata = {
  title: "New to Ayurveda? Start Here and Find Your Dosha",
  description:
    "Exhausted, anxious, bloated or burned out? Start here: pick the problem you want help with, or take the free 3-minute dosha quiz to find your type.",
  alternates: { canonical: "/start-here" },
  openGraph: {
    title: "New to Ayurveda? Start Here and Find Your Dosha",
    description:
      "Exhausted, anxious, bloated or burned out? Start here: pick the problem you want help with, or take the free 3-minute dosha quiz to find your type.",
    type: "website",
    url: "https://www.doshaflow.com/start-here",
  },
}

export default function StartHerePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero Section - Large Editorial Headline */}
      <StartHereHero />
      
      {/* Symptom Pathways - Emotional Entrypoints */}
      <SymptomPathways />
      
      {/* Editorial Essays - Authority & Trust */}
      <StartHereEditorials />
      
      {/* Why Ayurveda Helped - Founder Reflection */}
      <WhyAyurvedaHelped />
      
      {/* Email Capture - Gentle & Restrained */}
      <EmailCapture />
      
      <Footer />
    </main>
  )
}
