import { BentoCard, BentoGrid } from "@/components/ui/bento-grid"

import { BENTO_FEATURES } from "./proofera-data"

/** Temel özellikler: sade Bento Grid. */
export function Features() {
  return (
    <section id="ozellikler" aria-labelledby="ozellikler-baslik" className="border-t bg-muted/30 py-24 sm:py-32">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 id="ozellikler-baslik" className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Üç temel katman üzerine kurulu yapı
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Arka planda blokzincir güvenliğini çalıştırırken, ön planda teknik karmaşadan arındırılmış sade bir kullanıcı deneyimi sunar.
          </p>
        </div>

        <BentoGrid className="mt-16">
          {BENTO_FEATURES.map((feature) => (
            <BentoCard key={feature.name} name={feature.name} description={feature.description} className={feature.className} />
          ))}
        </BentoGrid>
      </div>
    </section>
  )
}
