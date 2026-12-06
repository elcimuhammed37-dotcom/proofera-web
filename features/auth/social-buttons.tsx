"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { FieldSeparator } from "@/components/ui/field"
import { Spinner } from "@/components/ui/spinner"
import { authClient } from "@/kit/auth/auth-client"
import { AppleMark, GoogleMark } from "@/kit/auth/brand-marks"
import { DEMO_DEFAULT_USER, setDemoSession } from "@/lib/demo-session"

type Provider = "google" | "apple"

const PROVIDERS: { id: Provider; label: string; mark: React.ReactNode }[] = [
  { id: "google", label: "Google", mark: <GoogleMark /> },
  { id: "apple", label: "Apple", mark: <AppleMark /> },
]

/** Google ve Apple ile hızlı giriş, ardından "veya e-posta ile" ayırıcısı. */
export function SocialButtons({ disabled, onError }: { disabled?: boolean; onError: (message: string) => void }) {
  const router = useRouter()
  const [pending, setPending] = useState<Provider | null>(null)

  async function signIn(provider: Provider) {
    setPending(provider)
    try {
      await authClient.signInWith(provider)
      setDemoSession(DEMO_DEFAULT_USER)
      router.push("/dashboard")
    } catch (error) {
      onError(error instanceof Error ? error.message : "Giriş işlemi tamamlanamadı. Lütfen tekrar deneyin.")
      setPending(null)
    }
  }

  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        {PROVIDERS.map((provider) => (
          <Button
            key={provider.id}
            type="button"
            variant="outline"
            className="h-9"
            disabled={disabled || pending !== null}
            onClick={() => signIn(provider.id)}
          >
            {pending === provider.id ? <Spinner data-icon="inline-start" /> : provider.mark}
            {provider.label}
          </Button>
        ))}
      </div>
      <FieldSeparator className="my-6">veya e-posta ile</FieldSeparator>
    </>
  )
}
