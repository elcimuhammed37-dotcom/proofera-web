"use client"

import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BriefcaseIcon,
  CheckCircle2Icon,
  FileTextIcon,
  FolderCodeIcon,
  LightbulbIcon,
  ListChecksIcon,
  MessagesSquareIcon,
  RotateCcwIcon,
  ShieldCheckIcon,
  SparklesIcon,
} from "lucide-react"
import Link from "next/link"
import { useState } from "react"

import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"
import { PillBars } from "@/kit/charts/pill-bars"
import { IconTile } from "@/kit/ui-patterns/icon-tile"
import { PageHeader } from "@/kit/ui-patterns/page-header"
import { Segmented } from "@/kit/ui-patterns/segmented"
import { StatusBadge, type Tone } from "@/kit/ui-patterns/status-badge"
import { Widget, WidgetHeader, WidgetValue } from "@/kit/widgets/widget"
import { recordInterview, useCareer } from "@/lib/career-store"
import { average, rate, scoreAnswer } from "@/lib/evaluate"
import { cn } from "@/lib/utils"

import { INTERVIEW_TARGETS, type InterviewTarget } from "./data"

const MIN_LENGTH = 40

type KindFilter = "all" | "Proje" | "Pozisyon"

const RATING_TONE: Record<"strong" | "fair" | "weak", Tone> = {
  strong: "success",
  fair: "info",
  weak: "danger",
}

const ANSWER_TEMPLATE =
  "Yaklaşımım ve mimari kararım: Katmanları servis ve veri erişimi olarak ayırıp bağımlılıkları izole ettim.\nAldığım güvenlik ve kalite önlemleri: Token doğrulama, yetkilendirme kontrolü ve uç durumlar için birim/entegrasyon testleri uyguladım.\nÖlçüm ve sonuç: Hata senaryolarını günlüklerle izleyip performans ve bakım kolaylığını doğruladım."

function summarize(target: InterviewTarget, answers: string[]) {
  const items = target.questions.map((question, index) => ({
    competency: question.competency,
    question: question.question,
    score: scoreAnswer(answers[index] ?? "", question.keywords),
    tip: question.tip,
  }))
  const overall = average(items.map((item) => item.score))
  return {
    items,
    overall,
    strengths: items.filter((item) => item.score >= 75).map((item) => item.competency),
    improvements: items.filter((item) => item.score < 75),
  }
}

export function InterviewPage() {
  const career = useCareer()
  const [kindFilter, setKindFilter] = useState<KindFilter>("all")
  const [targetId, setTargetId] = useState<string | null>(null)
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<string[]>([])
  const [finished, setFinished] = useState(false)

  const target = INTERVIEW_TARGETS.find((item) => item.id === targetId) ?? null
  const completedMap = new Map(career.interviews.map((item) => [item.id, item.score]))
  const filteredTargets = INTERVIEW_TARGETS.filter(
    (item) => kindFilter === "all" || item.kind === kindFilter
  )

  function start(id: string) {
    setTargetId(id)
    setStep(0)
    setAnswers([])
    setFinished(false)
  }

  function leave() {
    setTargetId(null)
    setStep(0)
    setAnswers([])
    setFinished(false)
  }

  function insertStructure() {
    setAnswers((current) => {
      const copy = [...current]
      const existing = (copy[step] ?? "").trim()
      copy[step] = existing ? `${existing}\n\n${ANSWER_TEMPLATE}` : ANSWER_TEMPLATE
      return copy
    })
  }

  function next() {
    if (!target) {
      return
    }
    if (step >= target.questions.length - 1) {
      const result = summarize(target, answers)
      recordInterview(target.id, result.overall)
      setFinished(true)
      return
    }
    setStep((current) => current + 1)
  }

  return (
    <>
      <PageHeader
        title="Dinamik Mülakat Stüdyosu"
        description="Seçtiğiniz projeye veya hedef pozisyona uyarlanan teknik soruları yanıtlayın; yapay zekâ destekli yetkinlik analiz raporuyla Seviye 3 kanıt oluşturun."
        meta={
          <StatusBadge tone="success">
            {completedMap.size}/{INTERVIEW_TARGETS.length} Doğrulandı
          </StatusBadge>
        }
        actions={
          target ? (
            <Button variant="outline" onClick={leave}>
              <ArrowLeftIcon data-icon="inline-start" />
              Tüm Mülakat Hedefleri
            </Button>
          ) : (
            <Link href="/profilim" className={buttonVariants({ variant: "outline" })}>
              <ShieldCheckIcon data-icon="inline-start" />
              Yetkinlik Profilim
            </Link>
          )
        }
      />

      {/* HEDEF SEÇİM EKRANI */}
      {!target && (
        <>
          <div className="relative isolate flex flex-col justify-between gap-5 overflow-hidden rounded-2xl bg-sidebar p-6 text-sidebar-foreground shadow-(--surface-shadow-raised) sm:flex-row sm:items-center sm:p-7">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-10 [background-image:radial-gradient(90%_90%_at_0%_0%,color-mix(in_oklch,var(--sidebar-primary)_42%,transparent),transparent_65%)]"
            />
            <div className="flex flex-col gap-1.5">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-sidebar-foreground/20 bg-sidebar-foreground/10 px-3 py-0.5 text-xs font-medium">
                <SparklesIcon className="size-3.5" aria-hidden />
                Seviye 3 Kanıt Doğrulama Akışı
              </span>
              <h2 className="font-heading text-xl font-bold tracking-tight sm:text-2xl">
                Çalışmanıza veya hedef rolünüze özel mülakat seçin
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-sidebar-foreground/80">
                Her oturum mimari kararlarınızı, problem çözme derinliğinizi ve kalite yaklaşımınızı standart kriterlerle analiz eder.
              </p>
            </div>

            <div className="grid shrink-0 grid-cols-2 gap-2.5 text-center sm:w-56">
              <div className="rounded-xl border border-sidebar-foreground/15 bg-sidebar-foreground/8 p-3">
                <p className="font-mono text-xl font-bold">3 Adım</p>
                <p className="text-[11px] text-sidebar-foreground/75">Derinlemesine Soru</p>
              </div>
              <div className="rounded-xl border border-sidebar-foreground/15 bg-sidebar-foreground/8 p-3">
                <p className="font-mono text-xl font-bold">Seviye 3</p>
                <p className="text-[11px] text-sidebar-foreground/75">En Üst Kanıt Düzeyi</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <p className="text-sm font-medium text-muted-foreground">
              Gösterilen mülakat akışları ({filteredTargets.length})
            </p>
            <Segmented<KindFilter>
              aria-label="Mülakat türüne göre filtrele"
              value={kindFilter}
              onChange={setKindFilter}
              className="sm:w-80"
              options={[
                { value: "all", label: "Tümü" },
                { value: "Proje", label: "Proje Odaklı" },
                { value: "Pozisyon", label: "Pozisyon Odaklı" },
              ]}
            />
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {filteredTargets.map((item) => {
              const prevScore = completedMap.get(item.id)
              const isProject = item.kind === "Proje"
              return (
                <Widget
                  key={item.id}
                  className="justify-between transition-all duration-250 hover:-translate-y-0.5 hover:shadow-(--surface-shadow-raised)"
                >
                  <div className="flex flex-col gap-4 px-(--card-spacing)">
                    <div className="flex items-start justify-between gap-3">
                      <IconTile
                        icon={isProject ? FolderCodeIcon : BriefcaseIcon}
                        tone={isProject ? "lead" : "info"}
                        size="md"
                      />
                      {prevScore !== undefined ? (
                        <StatusBadge tone="success">Tamamlandı · {prevScore}/100</StatusBadge>
                      ) : (
                        <StatusBadge tone={isProject ? "info" : "neutral"} dot={false}>
                          {item.kind} Mülakatı
                        </StatusBadge>
                      )}
                    </div>

                    <div>
                      <h3 className="font-heading text-lg font-semibold tracking-tight">{item.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
                    </div>

                    <div className="flex flex-col gap-2 rounded-xl border bg-muted/30 p-3">
                      <span className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                        Ölçülen Yetkinlikler ({item.questions.length} Soru)
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {item.questions.map((q) => (
                          <Badge key={q.id} variant="secondary" className="bg-card text-xs">
                            {q.competency}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="border-t px-(--card-spacing) pt-4">
                    <Button className="w-full" onClick={() => start(item.id)}>
                      <MessagesSquareIcon data-icon="inline-start" />
                      {prevScore !== undefined ? "Mülakatı Yeniden Başlat" : "Dinamik Mülakata Başla"}
                    </Button>
                  </div>
                </Widget>
              )
            })}
          </div>
        </>
      )}

      {/* AKTİF MÜLAKAT STÜDYOSU (İKİ SÜTUNLU ÇALIŞMA ALANI) */}
      {target && !finished && (
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <Widget className="gap-5">
            {/* Adım Zaman Çizelgesi */}
            <div className="flex flex-col gap-4 border-b px-(--card-spacing) pb-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <StatusBadge tone="info" dot={false}>
                    {target.kind}
                  </StatusBadge>
                  <span className="text-sm font-semibold">{target.title}</span>
                </div>
                <span className="font-mono text-xs font-medium text-muted-foreground">
                  Adım {step + 1} / {target.questions.length}
                </span>
              </div>

              <div className="grid gap-2 sm:grid-cols-3">
                {target.questions.map((q, idx) => {
                  const done = idx < step
                  const current = idx === step
                  return (
                    <button
                      key={q.id}
                      type="button"
                      disabled={idx > step}
                      onClick={() => idx <= step && setStep(idx)}
                      className={cn(
                        "flex items-center gap-2 rounded-xl border px-3 py-2 text-start text-xs transition-colors",
                        current && "border-primary/50 bg-primary/8 font-semibold text-primary",
                        done && "border-success/35 bg-success/8 text-foreground hover:bg-success/12",
                        !current && !done && "bg-muted/30 text-muted-foreground opacity-70"
                      )}
                    >
                      <span
                        className={cn(
                          "flex size-5 shrink-0 items-center justify-center rounded-full font-mono text-[11px]",
                          current && "bg-primary text-primary-foreground",
                          done && "bg-success text-success-foreground",
                          !current && !done && "bg-muted text-muted-foreground"
                        )}
                      >
                        {done ? "✓" : idx + 1}
                      </span>
                      <span className="truncate">{q.competency}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Aktif Soru ve Yanıt Editörü */}
            <div className="flex flex-col gap-4 px-(--card-spacing)">
              <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
                <span className="font-mono text-[11px] font-semibold tracking-wider text-primary uppercase">
                  Odak Yetkinlik · {target.questions[step].competency}
                </span>
                <h2 className="mt-1.5 font-heading text-lg leading-snug font-semibold text-foreground sm:text-xl">
                  {target.questions[step].question}
                </h2>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label htmlFor="interview-answer" className="text-sm font-semibold">
                    Teknik Yanıtınız
                  </label>
                  <Button type="button" variant="ghost" size="sm" onClick={insertStructure}>
                    <FileTextIcon data-icon="inline-start" />
                    Örnek Yanıt Yapısı Ekle
                  </Button>
                </div>

                <Textarea
                  id="interview-answer"
                  rows={8}
                  placeholder="Aldığınız teknik kararları, değerlendirdiğiniz alternatifleri ve doğrulama yönteminizi somut örneklerle açıklayın…"
                  value={answers[step] ?? ""}
                  onChange={(event) =>
                    setAnswers((current) => {
                      const copy = [...current]
                      copy[step] = event.target.value
                      return copy
                    })
                  }
                />

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>
                    {(answers[step] ?? "").trim().length < MIN_LENGTH
                      ? `Devam etmek için en az ${MIN_LENGTH} karakter yazın (${(answers[step] ?? "").trim().length}/${MIN_LENGTH}).`
                      : "Yanıt uzunluğu yeterli, bir sonraki adıma geçebilirsiniz."}
                  </span>
                  <span className="font-mono tabular-nums">
                    {(answers[step] ?? "").trim().split(/\s+/).filter(Boolean).length} kelime
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-xl border bg-muted/35 p-3.5 text-xs">
                <LightbulbIcon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                <div>
                  <span className="font-semibold text-foreground">Değerlendirme İpucu: </span>
                  <span className="text-muted-foreground">{target.questions[step].tip}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 border-t px-(--card-spacing) pt-4">
              <Button
                variant="outline"
                disabled={step === 0}
                onClick={() => setStep((current) => Math.max(0, current - 1))}
              >
                Önceki Soru
              </Button>
              <Button disabled={(answers[step] ?? "").trim().length < MIN_LENGTH} onClick={next}>
                {step >= target.questions.length - 1 ? "Mülakatı Tamamla ve Analiz Et" : "Sonraki Soruya Geç"}
                <ArrowRightIcon data-icon="inline-end" />
              </Button>
            </div>
          </Widget>

          {/* Sağ Yan Panel: Canlı Değerlendirme Kriterleri */}
          <div className="flex flex-col gap-4">
            <Widget>
              <WidgetHeader title="Oturum Planı" icon={ListChecksIcon} />
              <ul className="flex flex-col gap-2 px-(--card-spacing)">
                {target.questions.map((q, idx) => {
                  const answered = (answers[idx] ?? "").trim().length >= MIN_LENGTH
                  return (
                    <li
                      key={q.id}
                      className="flex items-center justify-between gap-2 rounded-xl border bg-muted/25 px-3 py-2.5 text-xs"
                    >
                      <span className="font-medium">
                        {idx + 1}. {q.competency}
                      </span>
                      <StatusBadge tone={answered ? "success" : idx === step ? "info" : "muted"} dot={false}>
                        {answered ? "Hazır" : idx === step ? "Aktif" : "Sırada"}
                      </StatusBadge>
                    </li>
                  )
                })}
              </ul>
            </Widget>

            <Widget>
              <WidgetHeader title="Analiz Kriterleri" icon={SparklesIcon} />
              <div className="flex flex-col gap-2 px-(--card-spacing) text-xs leading-relaxed text-muted-foreground">
                <p>• <strong className="text-foreground">Kavramsal Doğruluk:</strong> Seçilen mimari ve araçların gerekçelendirilmesi.</p>
                <p>• <strong className="text-foreground">Uygulama Derinliği:</strong> Güvenlik, performans ve uç durumların ele alınması.</p>
                <p>• <strong className="text-foreground">Ölçüm &amp; Test:</strong> Sonucun somut metrik veya testlerle kanıtlanması.</p>
              </div>
            </Widget>
          </div>
        </div>
      )}

      {/* YAPAY ZEKÂ DESTEKLİ DEĞERLENDİRME ÖZETİ RAPORU */}
      {target && finished && (
        <div className="flex flex-col gap-5">
          {(() => {
            const result = summarize(target, answers)
            const overallRating = rate(result.overall)
            return (
              <>
                <div className="grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
                  <Widget className="justify-between">
                    <WidgetHeader
                      title="Yapay Zekâ Destekli Yetkinlik Değerlendirme Özeti"
                      icon={SparklesIcon}
                      action={<StatusBadge tone={RATING_TONE[overallRating.tone]}>{overallRating.label}</StatusBadge>}
                    />
                    <div className="px-(--card-spacing)">
                      <p className="text-sm text-muted-foreground">
                        <strong className="text-foreground">{target.title}</strong> oturumundaki yanıtlarınız standart mühendislik kriterlerine göre analiz edildi.
                      </p>
                    </div>
                    <WidgetValue
                      value={`${result.overall}/100`}
                      caption="Seviye 3: Dinamik Mülakat Doğrulamalı kanıt olarak profilinize kaydedildi"
                      size="xl"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t px-(--card-spacing) pt-4">
                      <div className="flex flex-wrap gap-2">
                        <Button variant="outline" onClick={() => start(target.id)}>
                          <RotateCcwIcon data-icon="inline-start" />
                          Oturumu Tekrarla
                        </Button>
                        <Button variant="ghost" onClick={leave}>
                          Başka Hedef Seç
                        </Button>
                      </div>
                      <Link href="/profilim" className={buttonVariants()}>
                        <CheckCircle2Icon data-icon="inline-start" />
                        Kanıtı Profilimde Gör
                      </Link>
                    </div>
                  </Widget>

                  <Widget className="justify-between">
                    <WidgetHeader title="Yetkinlik Bazlı Puan Grafiği" icon={MessagesSquareIcon} />
                    <div className="px-(--card-spacing)">
                      <PillBars
                        data={result.items.map((item) => ({
                          label: item.competency.split(" ")[0],
                          title: item.competency,
                          value: item.score,
                        }))}
                        barSize={36}
                        className="h-36"
                        format={(v) => `${v}/100`}
                      />
                    </div>
                    <div className="flex flex-col gap-2.5 border-t px-(--card-spacing) pt-3.5">
                      {result.items.map((item) => {
                        const r = rate(item.score)
                        return (
                          <div key={item.competency} className="flex flex-col gap-1">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-medium">{item.competency}</span>
                              <StatusBadge tone={RATING_TONE[r.tone]} dot={false} className="font-mono">
                                {r.label} · {item.score}/100
                              </StatusBadge>
                            </div>
                            <Progress value={item.score} aria-label={`${item.competency} puanı`} />
                          </div>
                        )
                      })}
                    </div>
                  </Widget>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <Widget>
                    <WidgetHeader title="Öne Çıkan Güçlü Yönler" icon={CheckCircle2Icon} />
                    <div className="px-(--card-spacing) text-sm leading-relaxed text-muted-foreground">
                      {result.strengths.length ? (
                        <ul className="flex flex-col gap-2">
                          {result.strengths.map((s) => (
                            <li key={s} className="flex items-center gap-2 text-foreground">
                              <CheckCircle2Icon className="size-4 shrink-0 text-success" />
                              <span>
                                <strong>{s}</strong> yetkinliğinde karar gerekçeleri ve doğrulama adımları net biçimde ortaya kondu.
                              </span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p>
                          Yanıtlarınızı somut mimari ödünleşimler, güvenlik kontrolleri ve test ölçümleriyle zenginleştirerek üst dilime taşıyabilirsiniz.
                        </p>
                      )}
                    </div>
                  </Widget>

                  <Widget>
                    <WidgetHeader title="Gelişim Geri Bildirimi" icon={LightbulbIcon} />
                    <div className="px-(--card-spacing) text-sm leading-relaxed text-muted-foreground">
                      {result.improvements.length ? (
                        <ul className="flex flex-col gap-2.5">
                          {result.improvements.map((item) => (
                            <li key={item.competency} className="rounded-xl border bg-muted/30 p-3 text-xs">
                              <span className="font-semibold text-foreground">{item.competency}: </span>
                              {item.tip}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-foreground">
                          Tüm yetkinlik başlıklarında kapsamlı ve kanıta dayalı yanıtlar ürettiniz.
                        </p>
                      )}
                    </div>
                  </Widget>
                </div>
              </>
            )
          })()}
        </div>
      )}
    </>
  )
}
