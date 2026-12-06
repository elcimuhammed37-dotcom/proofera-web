import type { Metadata } from "next"
import { Suspense } from "react"

import { CertificatesPage } from "@/features/certificates/certificates-page"

export const metadata: Metadata = {
  title: "Sertifikalar ve Doğrulama",
  description: "QR kodlu ProofEra yetkinlik sertifikaları ve blokzincir doğrulama ekranı.",
}

export default function Page() {
  return (
    <Suspense>
      <CertificatesPage />
    </Suspense>
  )
}
