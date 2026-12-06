import { Comparison } from "./comparison"
import { Cta } from "./cta"
import { Features } from "./features"
import { Footer } from "./footer"
import { Hero } from "./hero"
import { LandingNavbar } from "./navbar"

/** ProofEra tanıtım sayfası: yalnızca beş sade bölüm. */
export function LandingPage() {
  return (
    <div lang="tr" className="min-h-svh bg-background text-foreground">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:text-sm"
      >
        İçeriğe geç
      </a>
      <LandingNavbar />
      <main id="main">
        <Hero />
        <Comparison />
        <Features />
        <Cta />
      </main>
      <Footer />
    </div>
  )
}
