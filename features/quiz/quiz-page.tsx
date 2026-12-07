"use client"

import {
  ArrowRightIcon,
  AwardIcon,
  CheckCircle2Icon,
  ClockIcon,
  Code2Icon,
  FlameIcon,
  GiftIcon,
  HeartIcon,
  LightbulbIcon,
  PlayIcon,
  RotateCcwIcon,
  ShieldCheckIcon,
  SparklesIcon,
  SwordsIcon,
  TrophyIcon,
  XCircleIcon,
  ZapIcon,
} from "lucide-react"
import Link from "next/link"
import { useCallback, useEffect, useRef, useState } from "react"

import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Confetti, ConfettiButton, type ConfettiRef } from "@/components/ui/confetti"
import { Progress } from "@/components/ui/progress"
import { PageHeader } from "@/kit/ui-patterns/page-header"
import { cn } from "@/lib/utils"

import { QUIZ_TRACKS, type QuizTrack } from "./data"

const QUESTION_SECONDS = 45
const MAX_SHIELDS = 3
const BASE_PROFILE_XP = 1240
const XP_PER_LEVEL = 500

type AnswerRecord = {
  questionId: string
  selectedOptionId: string | null
  correct: boolean
  earnedXp: number
  usedHint: boolean
  timeSpent: number
}

export function QuizPage() {
  const confettiRef = useRef<ConfettiRef>(null)

  const [selectedTrackId, setSelectedTrackId] = useState<string>(QUIZ_TRACKS[0].id)
  const [stage, setStage] = useState<"lobby" | "playing" | "completed">("lobby")
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null)
  const [revealed, setRevealed] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [timeLeft, setTimeLeft] = useState(QUESTION_SECONDS)

  const [sessionXp, setSessionXp] = useState(0)
  const [totalEarnedXp, setTotalEarnedXp] = useState(0)
  const [streak, setStreak] = useState(0)
  const [bestStreak, setBestStreak] = useState(0)
  const [shields, setShields] = useState(MAX_SHIELDS)
  const [lootboxOpened, setLootboxOpened] = useState(false)
  const [answers, setAnswers] = useState<AnswerRecord[]>([])
  const [completedTracks, setCompletedTracks] = useState<string[]>([])

  const track: QuizTrack = QUIZ_TRACKS.find((item) => item.id === selectedTrackId) ?? QUIZ_TRACKS[0]
  const currentQuestion = track.questions[questionIndex]

  const fireCelebration = useCallback(() => {
    const api = confettiRef.current
    if (!api) return

    void api.fire({
      particleCount: 90,
      spread: 75,
      origin: { x: 0.5, y: 0.55 },
    })

    window.setTimeout(() => {
      void api.fire({
        particleCount: 55,
        angle: 60,
        spread: 60,
        origin: { x: 0.15, y: 0.65 },
      })
      void api.fire({
        particleCount: 55,
        angle: 120,
        spread: 60,
        origin: { x: 0.85, y: 0.65 },
      })
    }, 240)
  }, [])

  useEffect(() => {
    if (stage !== "playing" || revealed) return

    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer)
          setRevealed(true)
          setStreak(0)
          setShields((s) => Math.max(0, s - 1))
          setAnswers((items) => [
            ...items,
            {
              questionId: currentQuestion.id,
              selectedOptionId: null,
              correct: false,
              earnedXp: 0,
              usedHint: showHint,
              timeSpent: QUESTION_SECONDS,
            },
          ])
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => window.clearInterval(timer)
  }, [stage, revealed, currentQuestion.id, showHint])

  function startTrack(trackId: string) {
    setSelectedTrackId(trackId)
    setStage("playing")
    setQuestionIndex(0)
    setSelectedOptionId(null)
    setRevealed(false)
    setShowHint(false)
    setTimeLeft(QUESTION_SECONDS)
    setSessionXp(0)
    setStreak(0)
    setBestStreak(0)
    setShields(MAX_SHIELDS)
    setLootboxOpened(false)
    setAnswers([])
  }

  function submitAnswer(optionId: string) {
    if (revealed) return
    setSelectedOptionId(optionId)
    setRevealed(true)

    const isCorrect = optionId === currentQuestion.correctOptionId
    const timeSpent = QUESTION_SECONDS - timeLeft

    if (isCorrect) {
      const nextStreak = streak + 1
      const multiplier = nextStreak >= 3 ? 1.5 : nextStreak === 2 ? 1.25 : 1
      const speedBonus = timeLeft >= 25 ? 25 : timeLeft >= 12 ? 10 : 0
      const hintPenalty = showHint ? 15 : 0
      const earned = Math.max(40, Math.round(currentQuestion.xp * multiplier) + speedBonus - hintPenalty)

      setStreak(nextStreak)
      setBestStreak((prev) => Math.max(prev, nextStreak))
      setSessionXp((prev) => prev + earned)
      setTotalEarnedXp((prev) => prev + earned)
      setAnswers((prev) => [
        ...prev,
        {
          questionId: currentQuestion.id,
          selectedOptionId: optionId,
          correct: true,
          earnedXp: earned,
          usedHint: showHint,
          timeSpent,
        },
      ])
    } else {
      setStreak(0)
      setShields((prev) => Math.max(0, prev - 1))
      setAnswers((prev) => [
        ...prev,
        {
          questionId: currentQuestion.id,
          selectedOptionId: optionId,
          correct: false,
          earnedXp: 0,
          usedHint: showHint,
          timeSpent,
        },
      ])
    }
  }

  function handleNext() {
    const isLast = questionIndex >= track.questions.length - 1
    if (isLast) {
      const shieldBonus = shields * 30
      if (shieldBonus > 0) {
        setSessionXp((prev) => prev + shieldBonus)
        setTotalEarnedXp((prev) => prev + shieldBonus)
      }
      setCompletedTracks((prev) => (prev.includes(track.id) ? prev : [...prev, track.id]))
      setStage("completed")
      window.setTimeout(() => {
        fireCelebration()
      }, 80)
      return
    }

    setQuestionIndex((prev) => prev + 1)
    setSelectedOptionId(null)
    setRevealed(false)
    setShowHint(false)
    setTimeLeft(QUESTION_SECONDS)
  }

  const profileXp = BASE_PROFILE_XP + totalEarnedXp
  const currentLevel = Math.floor(profileXp / XP_PER_LEVEL) + 1
  const levelProgress = Math.round(((profileXp % XP_PER_LEVEL) / XP_PER_LEVEL) * 100)

  const correctCount = answers.filter((a) => a.correct).length
  const accuracy = track.questions.length > 0 ? Math.round((correctCount / track.questions.length) * 100) : 0
  const quizProgress =
    stage === "completed"
      ? 100
      : Math.round(((questionIndex + (revealed ? 1 : 0)) / track.questions.length) * 100)

  return (
    <>
      <Confetti ref={confettiRef} manualstart className="pointer-events-none fixed inset-0 z-50 size-full" />

      <PageHeader
        title="Uygulamalı Görev ve Düello Quizi"
        description="Gerçek mühendislik senaryolarını süreye karşı çözün, seri çarpanıyla XP toplayın ve yetkinlik rozetinizi açın."
        meta={
          <Badge variant="outline" className="gap-1 border-primary/30 bg-primary/5 text-primary">
            <ZapIcon className="size-3" />
            Seviye {currentLevel} · {profileXp} XP
          </Badge>
        }
        actions={
          <>
            <Link href="/certificates" className={buttonVariants({ variant: "outline" })}>
              <ShieldCheckIcon data-icon="inline-start" />
              Sertifikalarım
            </Link>
            {stage !== "lobby" && (
              <Button variant="ghost" onClick={() => setStage("lobby")}>
                Tüm Kulvarlar
              </Button>
            )}
          </>
        }
      />

      {/* Üst Oyunlaştırma Durum Şeridi */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card size="sm">
          <CardHeader>
            <CardDescription className="flex items-center gap-1.5">
              <SparklesIcon className="size-3.5 text-primary" />
              Geliştirici Seviyesi
            </CardDescription>
            <CardTitle className="text-xl font-semibold tabular-nums">
              Seviye {currentLevel} <span className="text-sm font-normal text-muted-foreground">({profileXp} XP)</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="pb-1">
            <Progress value={levelProgress} aria-label="Sonraki seviyeye ilerleme" />
            <p className="mt-1.5 text-xs text-muted-foreground">
              Sonraki seviyeye {XP_PER_LEVEL - (profileXp % XP_PER_LEVEL)} XP kaldı
            </p>
          </CardContent>
        </Card>

        <Card size="sm">
          <CardHeader>
            <CardDescription className="flex items-center gap-1.5">
              <FlameIcon className="size-3.5 text-amber-500" />
              Aktif Kombo Serisi
            </CardDescription>
            <CardTitle className="text-xl font-semibold tabular-nums">
              {streak}x Seri{" "}
              <span className="text-sm font-normal text-muted-foreground">
                ({streak >= 3 ? "1.5x Çarpan" : streak === 2 ? "1.25x Çarpan" : "1.0x Çarpan"})
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">En yüksek seri: {bestStreak} doğru üst üste</p>
          </CardContent>
        </Card>

        <Card size="sm">
          <CardHeader>
            <CardDescription className="flex items-center gap-1.5">
              <HeartIcon className="size-3.5 text-rose-500" />
              Kusursuz Kalkanı
            </CardDescription>
            <CardTitle className="flex items-center gap-1.5 text-xl font-semibold">
              {Array.from({ length: MAX_SHIELDS }).map((_, idx) => (
                <HeartIcon
                  key={idx}
                  className={cn(
                    "size-5 transition-all",
                    idx < shields ? "fill-rose-500 text-rose-500" : "text-muted-foreground/30"
                  )}
                />
              ))}
              <span className="ms-1 text-sm font-normal text-muted-foreground tabular-nums">
                {shields}/{MAX_SHIELDS}
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">Kalan her kalkan bitişte +30 XP kazandırır</p>
          </CardContent>
        </Card>

        <Card size="sm">
          <CardHeader>
            <CardDescription className="flex items-center gap-1.5">
              <TrophyIcon className="size-3.5 text-emerald-500" />
              Tamamlanan Düellolar
            </CardDescription>
            <CardTitle className="text-xl font-semibold tabular-nums">
              {completedTracks.length}/{QUIZ_TRACKS.length} Kulvar
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">Bu oturumda kazanılan: +{ totalEarnedXp } XP</p>
          </CardContent>
        </Card>
      </div>

      {/* LOBİ: Kulvar Seçimi */}
      {stage === "lobby" && (
        <div className="grid gap-4 lg:grid-cols-3">
          {QUIZ_TRACKS.map((item) => {
            const done = completedTracks.includes(item.id)
            const totalTrackXp = item.questions.reduce((acc, q) => acc + q.xp, 0)
            return (
              <Card key={item.id} className="justify-between">
                <CardHeader>
                  <div className="mb-1 flex flex-wrap items-center gap-2">
                    <Badge variant="outline" className="font-mono text-[11px]">
                      {item.certificateCode}
                    </Badge>
                    {done && (
                      <Badge className="bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2Icon />
                        Tamamlandı
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                  <CardDescription>{item.subtitle}</CardDescription>
                </CardHeader>

                <CardContent className="flex flex-col gap-3">
                  <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-1 font-medium text-foreground">
                      <Code2Icon className="size-3.5 text-primary" />
                      {item.questions.length} Uygulamalı Soru
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-1">
                      <ClockIcon className="size-3.5" />~{item.estimatedMinutes} dk
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-primary/10 px-2 py-1 font-mono font-medium text-primary">
                      +{totalTrackXp} Baz XP
                    </span>
                  </div>

                  <div className="rounded-lg border border-dashed bg-muted/30 p-3 text-xs">
                    <p className="font-medium text-foreground">Açılacak Ödül & Rozet:</p>
                    <p className="mt-0.5 text-muted-foreground">{item.lootboxReward}</p>
                  </div>
                </CardContent>

                <CardFooter className="justify-between gap-2">
                  <Link
                    href={`/certificates?code=${item.certificateCode}`}
                    className="text-xs font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                  >
                    Rozet kaydını gör
                  </Link>
                  <Button onClick={() => startTrack(item.id)}>
                    <PlayIcon data-icon="inline-start" />
                    {done ? "Tekrar Çöz" : "Düelloya Başla"}
                  </Button>
                </CardFooter>
              </Card>
            )
          })}
        </div>
      )}

      {/* AKTİF QUİZ EKRANI */}
      {stage === "playing" && currentQuestion && (
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <Card>
            <CardHeader className="border-b">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary">
                    Soru {questionIndex + 1} / {track.questions.length}
                  </Badge>
                  <Badge variant="outline">{currentQuestion.category}</Badge>
                  <Badge
                    variant="outline"
                    className={cn(
                      currentQuestion.difficulty === "İleri" && "border-amber-500/40 text-amber-600 dark:text-amber-400",
                      currentQuestion.difficulty === "Orta" && "border-primary/40 text-primary",
                      currentQuestion.difficulty === "Başlangıç" && "border-emerald-500/40 text-emerald-600 dark:text-emerald-400"
                    )}
                  >
                    {currentQuestion.difficulty} · +{currentQuestion.xp} XP
                  </Badge>
                </div>

                <div
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-semibold tabular-nums",
                    timeLeft <= 10
                      ? "border-destructive/40 bg-destructive/10 text-destructive"
                      : "border-border bg-muted/60 text-foreground"
                  )}
                  aria-live="off"
                >
                  <ClockIcon className="size-3.5" />
                  00:{String(timeLeft).padStart(2, "0")}
                </div>
              </div>

              <div className="pt-2">
                <Progress value={quizProgress} aria-label="Quiz ilerlemesi" />
              </div>
            </CardHeader>

            <CardContent className="flex flex-col gap-5 pt-2">
              <div className="flex flex-col gap-2">
                <p className="text-sm text-muted-foreground">{currentQuestion.scenario}</p>
                <div className="overflow-x-auto rounded-xl border border-sidebar-border bg-sidebar p-4 font-mono text-xs leading-relaxed text-sidebar-foreground">
                  <div className="mb-2 flex items-center justify-between border-b border-sidebar-foreground/15 pb-1.5 text-[11px] text-sidebar-foreground/70">
                    <span>senaryo.{currentQuestion.codeLang}</span>
                    <span>Pratik Vaka</span>
                  </div>
                  <pre className="whitespace-pre">{currentQuestion.code}</pre>
                </div>
              </div>

              <h2 className="font-heading text-lg font-semibold leading-snug">{currentQuestion.question}</h2>

              {/* Seçenekler */}
              <div className="grid gap-2.5" role="radiogroup" aria-label="Soru seçenekleri">
                {currentQuestion.options.map((opt, idx) => {
                  const letter = String.fromCharCode(65 + idx)
                  const isSelected = selectedOptionId === opt.id
                  const isRightOption = opt.id === currentQuestion.correctOptionId

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={revealed}
                      onClick={() => submitAnswer(opt.id)}
                      className={cn(
                        "flex w-full items-start gap-3 rounded-xl border p-3.5 text-start transition-all focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
                        !revealed && "hover:border-primary/50 hover:bg-primary/5",
                        revealed && isRightOption && "border-emerald-500/60 bg-emerald-500/10",
                        revealed && isSelected && !isRightOption && "border-destructive/60 bg-destructive/10",
                        revealed && !isSelected && !isRightOption && "opacity-60"
                      )}
                    >
                      <span
                        className={cn(
                          "flex size-6 shrink-0 items-center justify-center rounded-md border font-mono text-xs font-semibold",
                          revealed && isRightOption && "border-emerald-500 bg-emerald-500 text-white",
                          revealed && isSelected && !isRightOption && "border-destructive bg-destructive text-white",
                          !revealed && "bg-muted text-muted-foreground"
                        )}
                      >
                        {letter}
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                        <span className="text-sm font-medium">{opt.label}</span>
                        {opt.detail && <span className="text-xs text-muted-foreground">{opt.detail}</span>}
                      </span>
                      {revealed && isRightOption && <CheckCircle2Icon className="mt-0.5 size-5 shrink-0 text-emerald-500" />}
                      {revealed && isSelected && !isRightOption && (
                        <XCircleIcon className="mt-0.5 size-5 shrink-0 text-destructive" />
                      )}
                    </button>
                  )
                })}
              </div>

              {/* İpucu Kutusu */}
              {showHint && !revealed && (
                <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-900 dark:text-amber-200">
                  <LightbulbIcon className="mt-0.5 size-4 shrink-0 text-amber-500" />
                  <div>
                    <p className="font-semibold">Teknik İpucu (-15 XP):</p>
                    <p className="mt-0.5 opacity-90">{currentQuestion.hint}</p>
                  </div>
                </div>
              )}

              {/* Çözüm Açıklaması */}
              {revealed && (
                <div
                  role="status"
                  className={cn(
                    "flex flex-col gap-1.5 rounded-xl border p-4 text-sm",
                    selectedOptionId === currentQuestion.correctOptionId
                      ? "border-emerald-500/30 bg-emerald-500/10"
                      : "border-destructive/30 bg-destructive/10"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold">
                      {selectedOptionId === currentQuestion.correctOptionId
                        ? "Doğru Çözüm! Kanıt doğrulandı."
                        : selectedOptionId === null
                          ? "Süre Doldu!"
                          : "Beklenmeyen Çıktı — Çözümü İnceleyin"}
                    </span>
                    {answers[answers.length - 1]?.earnedXp > 0 && (
                      <Badge className="bg-emerald-600 text-white">
                        +{answers[answers.length - 1].earnedXp} XP
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground">{currentQuestion.explanation}</p>
                </div>
              )}
            </CardContent>

            <CardFooter className="justify-between gap-2">
              {!revealed ? (
                <Button
                  variant="outline"
                  size="sm"
                  disabled={showHint}
                  onClick={() => setShowHint(true)}
                >
                  <LightbulbIcon data-icon="inline-start" />
                  {showHint ? "İpucu Açık" : "İpucu Al (-15 XP)"}
                </Button>
              ) : (
                <span className="text-xs text-muted-foreground">
                  Oturum Puanı: <strong className="font-mono text-foreground">{sessionXp} XP</strong>
                </span>
              )}

              <Button disabled={!revealed} onClick={handleNext}>
                {questionIndex >= track.questions.length - 1 ? "Quizi Tamamla" : "Sonraki Görev"}
                <ArrowRightIcon data-icon="inline-end" />
              </Button>
            </CardFooter>
          </Card>

          {/* Sağ Yan Panel: Canlı Düello Özeti */}
          <div className="flex flex-col gap-4">
            <Card size="sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <SwordsIcon className="size-4 text-primary" />
                  {track.title}
                </CardTitle>
                <CardDescription>Hedef Rozet: {track.certificateCode}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-2.5">
                {track.questions.map((q, idx) => {
                  const record = answers[idx]
                  const isCurrent = idx === questionIndex
                  return (
                    <div
                      key={q.id}
                      className={cn(
                        "flex items-center justify-between rounded-lg border px-3 py-2 text-xs",
                        isCurrent && "border-primary/40 bg-primary/5 font-medium"
                      )}
                    >
                      <span className="truncate">
                        {idx + 1}. {q.category}
                      </span>
                      {record ? (
                        record.correct ? (
                          <span className="font-mono text-emerald-600 dark:text-emerald-400">+{record.earnedXp} XP</span>
                        ) : (
                          <span className="font-mono text-destructive">0 XP</span>
                        )
                      ) : isCurrent ? (
                        <span className="text-primary">Aktif</span>
                      ) : (
                        <span className="text-muted-foreground">Bekliyor</span>
                      )}
                    </div>
                  )
                })}
              </CardContent>
            </Card>

            <Card size="sm">
              <CardHeader>
                <CardTitle className="text-sm">Puanlama Kuralları</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-1.5 text-xs text-muted-foreground">
                <p>• Üst üste 2 doğru: <strong>1.25x</strong>, 3+ doğru: <strong>1.5x</strong> çarpan</p>
                <p>• İlk 20 saniyede doğru yanıt: <strong>+25 Hız Bonusu</strong></p>
                <p>• Kalan her kalkan bitişte <strong>+30 XP</strong> ekler</p>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* TAMAMLAMA EKRANI (Magic UI Confetti Tetiklenir) */}
      {stage === "completed" && (
        <Card className="overflow-hidden">
          <CardHeader className="border-b bg-primary/5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="gap-1">
                <AwardIcon />
                Görev Tamamlandı
              </Badge>
              <Badge variant="outline" className="font-mono">
                {track.certificateCode}
              </Badge>
            </div>
            <CardTitle className="mt-1 text-2xl font-bold">
              Tebrikler! {track.badgeName} kanıt kaydınız güncellendi.
            </CardTitle>
            <CardDescription>
              Uygulamalı senaryoları tamamladınız. Üretim çıktınız doğrulama ekranında QR kod ile paylaşıma hazır.
            </CardDescription>
            <CardAction>
              <ConfettiButton
                variant="outline"
                options={{ particleCount: 80, spread: 70 }}
                onClick={() => setLootboxOpened(true)}
              >
                <GiftIcon data-icon="inline-start" />
                {lootboxOpened ? "Ödül Kasası Açıldı!" : "Ödül Kasasını Aç"}
              </ConfettiButton>
            </CardAction>
          </CardHeader>

          <CardContent className="flex flex-col gap-6 pt-4">
            <div className="grid gap-4 sm:grid-cols-4">
              <div className="rounded-xl border bg-muted/30 p-4">
                <p className="text-xs text-muted-foreground">Kazanılan Toplam XP</p>
                <p className="mt-1 font-mono text-2xl font-bold text-primary">+{sessionXp} XP</p>
              </div>
              <div className="rounded-xl border bg-muted/30 p-4">
                <p className="text-xs text-muted-foreground">Doğruluk Oranı</p>
                <p className="mt-1 font-mono text-2xl font-bold">
                  %{accuracy} ({correctCount}/{track.questions.length})
                </p>
              </div>
              <div className="rounded-xl border bg-muted/30 p-4">
                <p className="text-xs text-muted-foreground">En Yüksek Seri</p>
                <p className="mt-1 font-mono text-2xl font-bold">{bestStreak}x Kombo</p>
              </div>
              <div className="rounded-xl border bg-muted/30 p-4">
                <p className="text-xs text-muted-foreground">Kalkan Bonusu</p>
                <p className="mt-1 font-mono text-2xl font-bold">+{shields * 30} XP</p>
              </div>
            </div>

            {lootboxOpened && (
              <div className="flex items-center justify-between gap-4 rounded-xl border border-primary/30 bg-primary/5 p-4">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <GiftIcon className="size-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">Kazanılan Kasa Ödülü: {track.lootboxReward}</p>
                    <p className="text-xs text-muted-foreground">
                      Ödül paketiniz geliştirici profilinize ve doğrulama kaydınıza tanımlandı.
                    </p>
                  </div>
                </div>
                <Badge variant="secondary">Aktif</Badge>
              </div>
            )}

            <div className="flex flex-col gap-2">
              <h3 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                Soru Bazlı Kanıt Özeti
              </h3>
              <div className="divide-y rounded-xl border">
                {track.questions.map((q, idx) => {
                  const rec = answers[idx]
                  return (
                    <div key={q.id} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm">
                      <div className="flex items-center gap-2.5">
                        {rec?.correct ? (
                          <CheckCircle2Icon className="size-4 text-emerald-500" />
                        ) : (
                          <XCircleIcon className="size-4 text-destructive" />
                        )}
                        <span className="font-medium">{q.category}:</span>
                        <span className="text-muted-foreground">{q.question}</span>
                      </div>
                      <span className="font-mono text-xs font-semibold">
                        {rec?.correct ? `+${rec.earnedXp} XP (${rec.timeSpent} sn)` : "0 XP"}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          </CardContent>

          <CardFooter className="flex-wrap justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" onClick={() => startTrack(track.id)}>
                <RotateCcwIcon data-icon="inline-start" />
                Bu Kulvarı Tekrar Çöz
              </Button>
              <Button variant="ghost" onClick={() => setStage("lobby")}>
                Başka Kulvar Seç
              </Button>
            </div>

            <Link href={`/certificates?code=${track.certificateCode}`} className={buttonVariants()}>
              <ShieldCheckIcon data-icon="inline-start" />
              QR Kodlu Sertifikayı Görüntüle ({track.certificateCode})
            </Link>
          </CardFooter>
        </Card>
      )}
    </>
  )
}
