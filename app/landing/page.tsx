import type { Metadata } from "next"

import { LandingPage } from "@/features/landing/landing-page"

export const metadata: Metadata = {
  title: { absolute: "ProofEra — Kanıta Dayalı Yetkinlik ve Doğrulama Platformu" },
  description:
    "ProofEra; uygulamalı görevler, mini projeler ve süreli düellolarla gerçek üretimi blokzincir güvencesiyle doğrulayan dijital yetkinlik platformudur.",
}

export default function Page() {
  return <LandingPage />
}
