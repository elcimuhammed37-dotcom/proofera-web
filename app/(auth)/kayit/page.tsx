import type { Metadata } from "next"

import { AuthShell } from "@/features/auth/auth-shell"
import { SignUpForm } from "@/features/auth/sign-up-form"

export const metadata: Metadata = { title: "Kayıt Ol" }

export default function Page() {
  return (
    <AuthShell>
      <SignUpForm />
    </AuthShell>
  )
}
