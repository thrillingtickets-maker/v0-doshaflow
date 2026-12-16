"use client"

import { m } from "framer-motion"

// The founder section appears on the homepage (where the hero already has the
// page's h1) and on /founder (where this heading is the page's only h1).
// Default to h2 so the homepage keeps a single h1; /founder passes "h1".
export function Founder({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" } = {}) {
  const Heading = headingLevel
  return (
    <section id="founder" className="px-6 py-24 md:py-32 bg-background">
      <div className="max-w-3xl mx-auto">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-2 mb-6 text-sm font-medium tracking-wide uppercase bg-secondary text-secondary-foreground rounded-full">
            Meet the Founder
          </span>
          <Heading className="font-serif text-4xl md:text-5xl font-medium text-foreground mb-6 text-balance">
            Built by someone who needed it first
          </Heading>
        </m.div>

        <m.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h3 className="font-serif text-2xl md:text-3xl font-medium text-foreground mb-1 text-center">
            Alex Osborne
          </h3>
          <p className="text-sm text-muted-foreground text-center uppercase tracking-wide">
            Founder of DoshaFlow
          </p>

          <div className="mt-8 space-y-4 text-foreground/90 leading-relaxed">
            <p>
              I&apos;m Alex Osborne. I&apos;m not a doctor, an Ayurvedic physician, or a
              credentialed practitioner — and DoshaFlow doesn&apos;t pretend otherwise.
              I&apos;m someone who spent years overstimulated, under-rested, and
              frustrated by wellness advice that was either vague mysticism or
              aggressive optimization, and who went looking for something more
              practical.
            </p>
            <p>
              I built DoshaFlow after burning out and spending time at an Ayurvedic
              retreat in Bengaluru, India, expecting very little. What I found was a
              practical framework for recovery — and a gap between that tradition and
              how it&apos;s sold in the West. I started writing things down, testing
              routines, and reading widely to separate what holds up from what
              doesn&apos;t.
            </p>
            <p>
              DoshaFlow exists to translate Ayurvedic principles into clear,
              evidence-aware guidance — without the guru act, the fear-mongering, or
              the promises no one can keep. It is educational wellness content, not
              medical advice, and it points you toward qualified professionals for
              anything that needs one.
            </p>
          </div>
        </m.div>
      </div>
    </section>
  )
}
