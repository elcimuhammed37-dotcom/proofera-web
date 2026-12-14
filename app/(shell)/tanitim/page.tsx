import type { Metadata } from "next"

import { InAppShowcase } from "@/features/landing/in-app-showcase"

export const metadata: Metadata = {
  title: "Tanıtım Sayfası",
  description:
    "ProofEra, genç yeteneklerin becerilerini somut çalışmalarla kanıtladığı, şirketlerin ise gerçek yetenekleri keşfettiği bir kariyer platformudur.",
}

export default function Page() {
  return <InAppShowcase />
}
