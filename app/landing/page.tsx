import type { Metadata } from "next"

import { LandingPage } from "@/features/landing/landing-page"

export const metadata: Metadata = {
  title: { absolute: "ProofEra — Somut Çalışmalarla Kanıtlanan Kariyer Platformu" },
  description:
    "ProofEra, genç yeteneklerin becerilerini somut çalışmalarla kanıtladığı, şirketlerin ise gerçek yetenekleri keşfettiği bir kariyer platformudur.",
}

export default function Page() {
  return <LandingPage />
}
