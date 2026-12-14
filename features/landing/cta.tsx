import { ArrowRightIcon } from "lucide-react"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import { SHOWCASE_CTA } from "./proofera-data"

export function Cta() {
  return (
    <section id="basla" aria-labelledby="cta-baslik" className="relative isolate overflow-hidden border-t bg-muted/35 py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 [background-image:radial-gradient(color-mix(in_oklch,var(--primary)_28%,transparent)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_55%_60%_at_50%_50%,black,transparent)]"
      />
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
        <h2 id="cta-baslik" className="font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">
          {SHOWCASE_CTA.title}
        </h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          {SHOWCASE_CTA.description}
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Link href="/kayit" className={cn(buttonVariants({ size: "lg" }), "h-11 px-6 text-base shadow-md shadow-primary/20")}>
            Kayıt Ol
            <ArrowRightIcon data-icon="inline-end" />
          </Link>
          <Link href="/giris" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 bg-card px-6 text-base")}>
            Giriş Yap
          </Link>
        </div>
      </div>
    </section>
  )
}
