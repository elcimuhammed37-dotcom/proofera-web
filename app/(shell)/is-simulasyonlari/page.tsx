import type { Metadata } from "next"

import { SimulationsPage } from "@/features/simulations/simulations-page"

export const metadata: Metadata = {
  title: "İş Simülasyonları",
  description: "Gerçek sektör senaryolarına dayalı uygulamalı iş simülasyonları.",
}

export default function Page() {
  return <SimulationsPage />
}
