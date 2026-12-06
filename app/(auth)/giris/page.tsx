import type { Metadata } from "next"

import { AuthShell } from "@/features/auth/auth-shell"
import { SignInForm } from "@/features/auth/sign-in-form"

export const metadata: Metadata = { title: "Giriş Yap" }

export default function Page() {
  return (
    <AuthShell>
      <SignInForm />
    </AuthShell>
  )
}
