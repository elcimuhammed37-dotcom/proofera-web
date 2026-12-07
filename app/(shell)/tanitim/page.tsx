import type { Metadata } from "next"

import { InAppShowcase } from "@/features/landing/in-app-showcase"

export const metadata: Metadata = {
  title: "Tanıtım Sayfası",
  description: "ProofEra kanıta dayalı yetkinlik ve doğrulama platformu tanıtımı.",
}

export default function Page() {
  return <InAppShowcase />
}
