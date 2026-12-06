import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function Cta() {
  return (
    <section id="basla" aria-labelledby="cta-baslik" className="border-t py-24 sm:py-32">
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
        <h2 id="cta-baslik" className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          Üretiminizi doğrulanabilir portföye dönüştürün.
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          Hesabınızı oluşturun veya demo oturumla öğrenci panelindeki uygulamalı görevleri ve QR kodlu sertifikaları hemen deneyimleyin.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link href="/kayit" className={cn(buttonVariants({ size: "lg" }), "h-11 px-6 text-base")}>
            Kayıt Ol
          </Link>
          <Link href="/giris" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 px-6 text-base")}>
            Giriş Yap
          </Link>
        </div>
      </div>
    </section>
  )
}
