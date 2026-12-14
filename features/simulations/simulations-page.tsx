"use client"

import {
  BriefcaseIcon,
  CheckCircle2Icon,
  ClockIcon,
  Code2Icon,
  DatabaseIcon,
  FileTextIcon,
  ListChecksIcon,
  NetworkIcon,
  RotateCcwIcon,
  SendIcon,
  ServerCogIcon,
  ShieldCheckIcon,
} from "lucide-react"
import Link from "next/link"
import { useState } from "react"

import { Button, buttonVariants } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"
import { PillBars } from "@/kit/charts/pill-bars"
import { IconTile, type TileTone } from "@/kit/ui-patterns/icon-tile"
import { PageHeader } from "@/kit/ui-patterns/page-header"
import { StatusBadge, type Tone } from "@/kit/ui-patterns/status-badge"
import { Widget, WidgetHeader, WidgetValue } from "@/kit/widgets/widget"
import { recordSimulation, useCareer } from "@/lib/career-store"
import { average, rate, scoreAnswer } from "@/lib/evaluate"
import { cn } from "@/lib/utils"

import { SIMULATIONS, type Simulation } from "./data"

const MIN_LENGTH = 60

const RATING_TONE: Record<"strong" | "fair" | "weak", Tone> = {
  strong: "success",
  fair: "info",
  weak: "danger",
}

const SCENARIO_VISUALS: Record<string, { icon: typeof ServerCogIcon; tone: TileTone; draft: string }> = {
  "api-hata-ayiklama": {
    icon: ServerCogIcon,
    tone: "lead",
    draft:
      "Kök neden: users.findById asenkron çağrısı await edilmemiş ve kullanıcı bulunamadığında null/undefined kontrolü yapılmamış; ayrıca items dizisi doğrulaması eksik.\nÇözüm: Girdi validasyonu ekler, kullanıcı yoksa 404 döndürür ve merkezi try/catch hata yönetimi middleware katmanı kurarım.\nTest: Kullanıcı bulunamayan ve boş sepet gönderilen uç durumlar için regresyon, birim ve entegrasyon testleri yazarım.\nRaporlama: Yapılandırılmış hata logları ve izleme alarmı tanımlayıp olayı ekibe kök neden raporuyla aktarırım.",
  },
  "veritabani-optimizasyonu": {
    icon: DatabaseIcon,
    tone: "info",
    draft:
      "Darboğaz analizi: EXPLAIN planında 8 milyon satırlık tabloda indeks olmadığı için tam tablo taraması (seq scan) ve ek sıralama maliyeti oluşuyor.\nİndeks stratejisi: Eşitlik filtreleri ve sıralama yönüyle uyumlu (customer_id, status, created_at DESC) bileşik indeks tanımlarım.\nÖlçüm: İndeks öncesi ve sonrası EXPLAIN ANALYZE sürelerini milisaniye bazında karşılaştırarak doğrulama yaparım.\nYan etkiler: Yazma/güncelleme maliyeti ve ek disk boyutu ödünleşimini değerlendirip bakım planına eklerim.",
  },
  "sistem-tasarimi": {
    icon: NetworkIcon,
    tone: "success",
    draft:
      "Gereksinimler: Günlük 5 milyon bildirim yükü, kampanya anlarındaki ani trafik artışı ve düşük gecikme hedeflerini kanallara göre tanımlarım.\nMimari bileşenler: API katmanı, mesaj kuyruğu, e-posta/SMS/mobil için ayrı worker tüketici servisleri, önbellek ve durum veritabanı kurarım.\nDayanıklılık: Hata anında exponential backoff ile yeniden deneme (retry), tekrar gönderimi önleyen idempotent anahtar ve dead-letter kuyruğu eklerim.\nÖdünleşimler: Yatay ölçekleme maliyeti, tutarlılık ve sistem karmaşıklığı alternatiflerini karşılaştırırım.",
  },
}

interface Result {
  overall: number
  items: { id: string; label: string; score: number; feedback: string }[]
}

function evaluate(simulation: Simulation, answer: string): Result {
  const items = simulation.criteria.map((criterion) => {
    const score = scoreAnswer(answer, criterion.keywords)
    const rating = rate(score)
    const feedback =
      rating.tone === "strong"
        ? "Bu kriteri güçlü ve somut biçimde karşılıyorsunuz."
        : `${rating.label === "Eksik" ? "Bu kriter yanıtınızda yeterince ele alınmamış." : "Bu kriter kısmen karşılanıyor."} Öneri: ${criterion.suggestion}`
    return { id: criterion.id, label: criterion.label, score, feedback }
  })
  return { overall: average(items.map((item) => item.score)), items }
}

export function SimulationsPage() {
  const career = useCareer()
  const [selectedId, setSelectedId] = useState<string>(SIMULATIONS[0].id)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [results, setResults] = useState<Record<string, Result>>({})

  const simulation = SIMULATIONS.find((item) => item.id === selectedId) ?? SIMULATIONS[0]
  const answer = answers[simulation.id] ?? ""
  const result = results[simulation.id]
  const completedMap = new Map(career.simulations.map((item) => [item.id, item.score]))

  function submit() {
    const next = evaluate(simulation, answer)
    setResults((current) => ({ ...current, [simulation.id]: next }))
    recordSimulation(simulation.id, next.overall)
  }

  function fillDraft() {
    const draft = SCENARIO_VISUALS[simulation.id]?.draft ?? ""
    setAnswers((current) => ({ ...current, [simulation.id]: draft }))
  }

  function reset() {
    setAnswers((current) => ({ ...current, [simulation.id]: "" }))
    setResults((current) => {
      const { [simulation.id]: _removed, ...rest } = current
      void _removed
      return rest
    })
  }

  return (
    <>
      <PageHeader
        title="İş Simülasyonları Stüdyosu"
        description="Gerçek sektör vakalarını inceleyin, mühendislik yaklaşımınızı gönderin ve standart kriterlere göre Seviye 2 kanıt raporu alın."
        meta={
          <StatusBadge tone="info">
            {completedMap.size}/{SIMULATIONS.length} Senaryo Tamamlandı
          </StatusBadge>
        }
        actions={
          <Link href="/profilim" className={buttonVariants({ variant: "outline" })}>
            <ShieldCheckIcon data-icon="inline-start" />
            Yetkinlik Profilim
          </Link>
        }
      />

      <div className="grid items-start gap-6 lg:grid-cols-[20rem_minmax(0,1fr)]">
        {/* Sol: Senaryo Seçici Kartları */}
        <nav aria-label="İş Simülasyonu Senaryoları" className="flex flex-col gap-3">
          {SIMULATIONS.map((item) => {
            const active = item.id === simulation.id
            const prevScore = completedMap.get(item.id)
            const visual = SCENARIO_VISUALS[item.id] ?? SCENARIO_VISUALS["api-hata-ayiklama"]
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedId(item.id)}
                className={cn(
                  "flex flex-col gap-3 rounded-2xl border bg-card p-4 text-start shadow-(--surface-shadow) transition-all hover:border-primary/40",
                  active && "border-primary/55 ring-2 ring-primary/18"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <IconTile icon={visual.icon} tone={visual.tone} size="sm" />
                  {prevScore !== undefined ? (
                    <StatusBadge tone="success">Onaylı · {prevScore}</StatusBadge>
                  ) : (
                    <StatusBadge tone="muted" dot={false}>
                      {item.category}
                    </StatusBadge>
                  )}
                </div>

                <div>
                  <p className="font-heading text-sm font-semibold leading-snug">{item.title}</p>
                  <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{item.context}</p>
                </div>

                <div className="flex items-center justify-between border-t pt-2.5 text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">{item.level} Düzey</span>
                  <span className="inline-flex items-center gap-1 font-mono">
                    <ClockIcon className="size-3" />
                    {item.duration}
                  </span>
                </div>
              </button>
            )
          })}
        </nav>

        {/* Sağ: Mühendislik Çalışma Tezgâhı */}
        <div className="flex flex-col gap-5">
          <Widget className="gap-5">
            <div className="flex flex-col gap-2 border-b px-(--card-spacing) pb-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge tone="info" dot={false}>
                    {simulation.category}
                  </StatusBadge>
                  <StatusBadge tone="muted" dot={false}>
                    {simulation.level} · {simulation.duration}
                  </StatusBadge>
                </div>
                <span className="font-mono text-xs text-primary">Hedef: Seviye 2 Kanıtı</span>
              </div>
              <h2 className="mt-1 font-heading text-xl font-bold tracking-tight">{simulation.title}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{simulation.context}</p>
            </div>

            <div className="flex flex-col gap-5 px-(--card-spacing)">
              {/* Görev Çağrısı */}
              <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm">
                <p className="mb-1 flex items-center gap-2 font-semibold text-primary">
                  <BriefcaseIcon className="size-4" />
                  Beklenen Mühendislik Çıktısı
                </p>
                <p className="leading-relaxed text-muted-foreground">{simulation.task}</p>
              </div>

              {/* Kod / Sorgu İnceleme Kutusu */}
              {simulation.snippet && (
                <div className="overflow-hidden rounded-xl border border-sidebar-border bg-sidebar text-sidebar-foreground">
                  <div className="flex items-center justify-between border-b border-sidebar-foreground/15 bg-sidebar-foreground/5 px-4 py-2 font-mono text-xs text-sidebar-foreground/75">
                    <span className="inline-flex items-center gap-2">
                      <Code2Icon className="size-3.5" aria-hidden />
                      {simulation.snippet.name}
                    </span>
                    <span>İncelenecek Vaka Kodu</span>
                  </div>
                  <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed whitespace-pre">
                    {simulation.snippet.code}
                  </pre>
                </div>
              )}

              {/* 4 Standart Değerlendirme Kriteri */}
              <div className="flex flex-col gap-2.5">
                <h3 className="flex items-center gap-2 text-sm font-semibold">
                  <ListChecksIcon className="size-4 text-primary" />
                  Standart Değerlendirme Rubriği ({simulation.criteria.length} Kriter)
                </h3>
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {simulation.criteria.map((criterion, idx) => (
                    <li key={criterion.id} className="flex gap-3 rounded-xl border bg-muted/30 p-3.5 text-xs">
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-lg bg-primary/10 font-mono font-semibold text-primary">
                        0{idx + 1}
                      </span>
                      <div>
                        <span className="font-semibold text-foreground">{criterion.label}</span>
                        <p className="mt-0.5 leading-relaxed text-muted-foreground">{criterion.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Çözüm Alanı */}
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label htmlFor="simulation-answer" className="text-sm font-semibold">
                    Çözüm ve Teknik Yaklaşımınız
                  </label>
                  {!result && (
                    <Button type="button" variant="ghost" size="sm" onClick={fillDraft}>
                      <FileTextIcon data-icon="inline-start" />
                      Örnek Çözüm Yaklaşımı Doldur
                    </Button>
                  )}
                </div>
                <Textarea
                  id="simulation-answer"
                  rows={8}
                  value={answer}
                  disabled={!!result}
                  placeholder="Kök neden analizini, önerdiğiniz kalıcı çözümü, doğrulama testlerini ve izleme/raporlama adımlarını yazın…"
                  onChange={(event) =>
                    setAnswers((current) => ({ ...current, [simulation.id]: event.target.value }))
                  }
                />
                {!result && (
                  <p className="text-xs text-muted-foreground">
                    {answer.trim().length < MIN_LENGTH
                      ? `Değerlendirme için en az ${MIN_LENGTH} karakter yazın (${answer.trim().length}/${MIN_LENGTH}).`
                      : "Çözümünüz değerlendirmeye hazır."}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t px-(--card-spacing) pt-4">
              {result ? (
                <Button variant="outline" onClick={reset}>
                  <RotateCcwIcon data-icon="inline-start" />
                  Yeni Çözüm Gönder
                </Button>
              ) : (
                <Button disabled={answer.trim().length < MIN_LENGTH} onClick={submit}>
                  <SendIcon data-icon="inline-start" />
                  Çözümü Gönder ve Değerlendir
                </Button>
              )}
              <Link href="/profilim" className={buttonVariants({ variant: "ghost" })}>
                Yetkinlik Profilime Git
              </Link>
            </div>
          </Widget>

          {/* Değerlendirme Sonuç Raporu Widget'ı */}
          {result && (
            <div role="status">
              <Widget className="ring-2 ring-primary/18">
              <WidgetHeader
                title="Standart Kriter Değerlendirme Raporu"
                icon={CheckCircle2Icon}
                action={
                  <StatusBadge tone={RATING_TONE[rate(result.overall).tone]}>
                    {rate(result.overall).label} · {result.overall}/100
                  </StatusBadge>
                }
              />

              <div className="grid items-center gap-6 px-(--card-spacing) md:grid-cols-[13rem_minmax(0,1fr)]">
                <div className="flex flex-col gap-3 rounded-xl border bg-muted/30 p-4">
                  <WidgetValue
                    value={`${result.overall}/100`}
                    caption="Seviye 2 kanıtı kaydedildi"
                    size="lg"
                    className="px-0"
                  />
                  <PillBars
                    data={result.items.map((item) => ({
                      label: item.label.split(" ")[0],
                      title: item.label,
                      value: item.score,
                    }))}
                    barSize={22}
                    className="h-24"
                    format={(v) => `${v}/100`}
                  />
                </div>

                <ul className="flex flex-col gap-3.5">
                  {result.items.map((item) => {
                    const r = rate(item.score)
                    return (
                      <li key={item.id} className="flex flex-col gap-1.5">
                        <div className="flex items-center justify-between gap-2 text-sm">
                          <span className="font-medium">{item.label}</span>
                          <StatusBadge tone={RATING_TONE[r.tone]} dot={false} className="font-mono text-xs">
                            {r.label} · {item.score}/100
                          </StatusBadge>
                        </div>
                        <Progress value={item.score} aria-label={`${item.label} puanı`} />
                        <p className="text-xs leading-relaxed text-muted-foreground">{item.feedback}</p>
                      </li>
                    )
                  })}
                </ul>
              </div>
              </Widget>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
