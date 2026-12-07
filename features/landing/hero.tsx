"use client"

import { useRouter } from "next/navigation"

import { ShimmerButton } from "@/components/ui/shimmer-button"

import { HERO_PREVIEW_ROWS } from "./proofera-data"

export function Hero() {
  const router = useRouter()

  return (
    <section id="top" className="py-24 sm:py-32 lg:py-36">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
        <div className="flex flex-col items-start">
          <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Sertifika beyanı değil, doğrulanabilir üretim kaydı.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
            ProofEra, öğrenmeyi pasif video izleme sürecinden çıkarır. Uygulamalı yazılım görevlerini, mini projeleri ve süreli düelloları tamamlayın; çıktılarınızı değiştirilemez bir dijital portföyle iş dünyasına sunun.
          </p>

          <div className="mt-10">
            <ShimmerButton
              background="var(--primary)"
              shimmerColor="var(--primary-foreground)"
              className="h-11 px-6 text-base font-medium shadow-lg shadow-primary/20"
              onClick={() => router.push("/kayit")}
            >
              Hemen Kayıt Ol
            </ShimmerButton>
          </div>
        </div>

        {/* Sade Sertifika Doğrulama Kartı Önizlemesi */}
        <div
          aria-label="Örnek Dijital Yetkinlik Kaydı"
          className="overflow-hidden rounded-2xl border bg-card shadow-sm"
        >
          <div className="flex items-start justify-between gap-4 border-b p-6">
            <div>
              <span className="text-xs font-medium tracking-wider text-muted-foreground">
                YETKİNLİK ROZETİ
              </span>
              <h2 className="mt-1 text-lg font-semibold">Algoritma ve Veri Yapıları</h2>
            </div>
            <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
              <span className="size-2 rounded-full bg-emerald-500" aria-hidden />
              Doğrulandı
            </span>
          </div>

          <ul className="divide-y">
            {HERO_PREVIEW_ROWS.map((row) => (
              <li key={row.name} className="flex items-center justify-between gap-4 px-6 py-4">
                <div className="flex min-w-0 flex-col gap-0.5">
                  <span className="truncate text-sm font-medium">{row.name}</span>
                  <span className="text-xs text-muted-foreground">{row.kind}</span>
                </div>
                <span className="shrink-0 font-mono text-xs font-medium text-primary">
                  {row.metric}
                </span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap justify-between gap-2 border-t bg-muted/40 px-6 py-3.5 font-mono text-xs text-muted-foreground">
            <span>
              KOD: <code className="text-foreground">PRF-2026-ALG01</code>
            </span>
            <span>
              KAYIT: <code className="text-foreground">0x8f4c...92e1</code>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
