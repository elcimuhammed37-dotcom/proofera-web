import type { Metadata } from "next"

import { QuizPage } from "@/features/quiz/quiz-page"

export const metadata: Metadata = {
  title: "Uygulamalı Quiz",
  description: "ProofEra pratik odaklı ve oyunlaştırılmış yetkinlik düellosu.",
}

export default function Page() {
  return <QuizPage />
}
