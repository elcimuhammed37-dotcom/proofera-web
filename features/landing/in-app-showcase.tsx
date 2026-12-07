import { CheckIcon, ShieldCheckIcon, SwordsIcon, XIcon } from "lucide-react"
import Link from "next/link"

import { BentoCard, BentoGrid } from "@/components/ui/bento-grid"
import { buttonVariants } from "@/components/ui/button"
import { PageHeader } from "@/kit/ui-patterns/page-header"
import { cn } from "@/lib/utils"

import { BENTO_FEATURES, COMPARISON, HERO_PREVIEW_ROWS } from "./proofera-data"

/**
 * Panel içi tanıtım ekranı (`/tanitim`): kullanıcıyı oturumdan veya kenar
 * çubuğundan koparmadan ProofEra yaklaşımını ve mimarisini sunar.
 */
export function InAppShowcase() {
  return (
    <>
      <PageHeader
        title="Platform Tanıtımı"
        description="ProofEra'nın kanıta dayalı yetkinlik ve blokzincir doğrulama yaklaşımı."
      />

      {/* Mavi-Beyaz Karşılama ve Örnek Sertifika Kartı */}
      <section
        aria-labelledby="tanitim-hero-baslik"
        className="relative isolate overflow-hidden rounded-2xl bg-sidebar p-6 text-sidebar-foreground shadow-(--surface-shadow-raised) sm:p-8 lg:p-10"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 [background-image:radial-gradient(90%_90%_at_0%_0%,color-mix(in_oklch,var(--sidebar-primary)_42%,transparent),transparent_65%)]"
        />

        <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col items-start">
            <span className="rounded-full border border-sidebar-foreground/20 bg-sidebar-foreground/10 px-3 py-1 text-xs font-medium text-sidebar-foreground">
              Kanıta Dayalı Yetkinlik Platformu
            </span>

            <h2
              id="tanitim-hero-baslik"
              className="mt-4 text-2xl font-bold tracking-tight text-balance sm:text-3xl lg:text-4xl"
            >
              Sertifika beyanı değil, doğrulanabilir üretim kaydı.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-sidebar-foreground/80 sm:text-base">
              ProofEra, öğrenmeyi pasif video izleme sürecinden çıkarır. Uygulamalı yazılım görevlerini, mini projeleri ve süreli düelloları tamamlayın; çıktılarınızı değiştirilemez bir dijital portföyle iş dünyasına sunun.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/quiz"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "bg-card text-foreground shadow-sm hover:bg-card/90"
                )}
              >
                <SwordsIcon data-icon="inline-start" />
                Uygulamalı Quize Geç
              </Link>
              <Link
                href="/certificates"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "border-sidebar-foreground/25 bg-sidebar-foreground/10 text-sidebar-foreground hover:bg-sidebar-foreground/20 hover:text-sidebar-foreground"
                )}
              >
                <ShieldCheckIcon data-icon="inline-start" />
                Sertifikaları İncele
              </Link>
            </div>
          </div>

          {/* Sağ: Saf Beyaz Sertifika Önizleme Kartı */}
          <div
            aria-label="Örnek Dijital Yetkinlik Kaydı"
            className="overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-lg"
          >
            <div className="flex items-start justify-between gap-4 border-b p-5">
              <div>
                <span className="text-[11px] font-semibold tracking-wider text-primary">
                  YETKİNLİK ROZETİ
                </span>
                <h3 className="mt-0.5 text-base font-semibold">Algoritma ve Veri Yapıları</h3>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden />
                Doğrulandı
              </span>
            </div>

            <ul className="divide-y">
              {HERO_PREVIEW_ROWS.map((row) => (
                <li key={row.name} className="flex items-center justify-between gap-4 px-5 py-3.5">
                  <div className="flex min-w-0 flex-col">
                    <span className="truncate text-sm font-medium">{row.name}</span>
                    <span className="text-xs text-muted-foreground">{row.kind}</span>
                  </div>
                  <span className="shrink-0 rounded-md bg-primary/10 px-2 py-0.5 font-mono text-xs font-medium text-primary">
                    {row.metric}
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap justify-between gap-2 border-t bg-secondary/50 px-5 py-3 font-mono text-xs text-muted-foreground">
              <span>
                KOD: <code className="font-semibold text-foreground">PRF-2026-ALG01</code>
              </span>
              <span>
                KAYIT: <code className="text-foreground">0x8f4c...92e1</code>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Klasik Model vs ProofEra Karşılaştırması */}
      <section aria-labelledby="tanitim-yaklasim-baslik" className="flex flex-col gap-5 pt-2">
        <div className="max-w-2xl">
          <h2 id="tanitim-yaklasim-baslik" className="text-xl font-bold tracking-tight sm:text-2xl">
            İzlenen saatleri değil, çalışan çıktıları ölçer.
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Çevrim içi eğitimlerden alınan standart sertifikalar adayın gerçek problem çözme becerisini kanıtlamaz. ProofEra, her yetkinlik belgesinin arkasına şeffaf bir üretim geçmişi yerleştirir.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border bg-card p-6 shadow-(--surface-shadow)">
            <h3 className="text-sm font-semibold text-muted-foreground">{COMPARISON.classic.title}</h3>
            <ul className="mt-5 flex flex-col gap-4">
              {COMPARISON.classic.items.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                  <XIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground/70" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-primary/30 bg-card p-6 shadow-(--surface-shadow) ring-1 ring-primary/10">
            <h3 className="text-sm font-semibold text-primary">{COMPARISON.proofera.title}</h3>
            <ul className="mt-5 flex flex-col gap-4">
              {COMPARISON.proofera.items.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed">
                  <CheckIcon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Temel Özellikler (Bento Grid) */}
      <section aria-labelledby="tanitim-ozellikler-baslik" className="flex flex-col gap-5 pt-2">
        <div className="max-w-2xl">
          <h2 id="tanitim-ozellikler-baslik" className="text-xl font-bold tracking-tight sm:text-2xl">
            Üç temel katman üzerine kurulu yapı
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Arka planda blokzincir güvenliğini çalıştırırken, ön planda teknik karmaşadan arındırılmış sade bir kullanıcı deneyimi sunar.
          </p>
        </div>

        <BentoGrid className="gap-5">
          {BENTO_FEATURES.map((feature) => (
            <BentoCard
              key={feature.name}
              name={feature.name}
              description={feature.description}
              className={cn("border-t-2 border-t-primary/40 p-6 shadow-(--surface-shadow)", feature.className)}
            />
          ))}
        </BentoGrid>
      </section>
    </>
  )
}
