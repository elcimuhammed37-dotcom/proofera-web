import type { Metadata } from "next"

import { ErrorScreen } from "./errors/error-screen"

export const metadata: Metadata = { title: "Sayfa Bulunamadı" }

export default function NotFound() {
  return (
    <ErrorScreen
      code="404"
      title="Sayfa bulunamadı"
      description="Aradığınız sayfa taşınmış veya adres hatalı yazılmış olabilir."
      secondary={{ label: "Tanıtım Sayfasına Git", href: "/landing" }}
    />
  )
}
