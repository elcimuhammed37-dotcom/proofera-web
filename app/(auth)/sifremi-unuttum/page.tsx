import type { Metadata } from "next"

import { AuthShell } from "@/features/auth/auth-shell"
import { ForgotPasswordForm } from "@/features/auth/forgot-password-form"

export const metadata: Metadata = { title: "Şifre Sıfırlama" }

export default function Page() {
  return (
    <AuthShell>
      <ForgotPasswordForm />
    </AuthShell>
  )
}
