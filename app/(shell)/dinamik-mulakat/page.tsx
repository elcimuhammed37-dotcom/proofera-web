import type { Metadata } from "next"

import { InterviewPage } from "@/features/interview/interview-page"

export const metadata: Metadata = {
  title: "Dinamik Mülakat",
  description: "Projenize ve hedef pozisyonunuza özel dinamik teknik mülakat.",
}

export default function Page() {
  return <InterviewPage />
}
