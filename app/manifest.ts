import type { MetadataRoute } from "next"

// Web app manifest: gives browsers and crawlers DoshaFlow's own icons at
// 192px and 512px (Rampify flagged the site as missing icons).
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "DoshaFlow",
    short_name: "DoshaFlow",
    description: "Ayurvedic dosha quiz, guides and teas for Vata, Pitta and Kapha.",
    start_url: "/",
    display: "browser",
    background_color: "#F5F0E8",
    theme_color: "#4A6741",
    icons: [
      { src: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
  }
}
