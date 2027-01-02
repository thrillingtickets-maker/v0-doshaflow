import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Free Dosha Quiz: What Is My Dosha Type? (No Email) | DoshaFlow" },
  description:
    "What is my dosha type? Find out free in about 3 minutes: 25 questions, an instant Vata, Pitta or Kapha result with your percentages. No email or sign-up.",
  keywords: [
    "dosha quiz",
    "free dosha quiz",
    "ayurvedic body type quiz",
    "ayurvedic body type",
    "vata pitta kapha quiz",
    "dosha test",
    "ayurveda test",
    "what is my dosha",
  ],
  alternates: { canonical: "/quiz" },
  openGraph: {
    title: "Free Dosha Quiz: What Is My Dosha Type?",
    description:
      "A free ayurvedic body type quiz to discover whether you're Vata, Pitta, or Kapha. 25 questions, personalized results, about 3 minutes.",
    type: "website",
    url: "https://www.doshaflow.com/quiz",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Dosha Quiz: What Is My Dosha Type?",
    description:
      "A free ayurvedic body type quiz to discover whether you're Vata, Pitta, or Kapha. 25 questions, personalized results, about 3 minutes.",
  },
}

export default function QuizLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
