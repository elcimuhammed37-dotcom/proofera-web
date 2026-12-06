"use client"

import { AlertCircleIcon, ZapIcon } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"

import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { authClient } from "@/kit/auth/auth-client"
import { DEMO_DEFAULT_USER, setDemoSession } from "@/lib/demo-session"

import { AuthHeader, AuthModeTabs } from "./auth-shell"
import { PasswordInput } from "./password-input"
import { SocialButtons } from "./social-buttons"
import { emailError, messageOf, passwordError } from "./validate"

type Errors = { email?: string; password?: string }

export function SignInForm() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [formError, setFormError] = useState<string>()
  const [pending, setPending] = useState(false)

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found: Errors = {
      email: emailError(email),
      password: passwordError(password),
    }
    setErrors(found)
    setFormError(undefined)
    if (found.email || found.password) {
      event.currentTarget
        .querySelector<HTMLElement>(`#${found.email ? "sign-in-email" : "sign-in-password"}`)
        ?.focus()
      return
    }
    setPending(true)
    try {
      await authClient.signIn(email.trim(), password)
      setDemoSession({ email: email.trim() })
      router.push("/dashboard")
    } catch (error) {
      setFormError(messageOf(error))
      setPending(false)
    }
  }

  function handleQuickDemoLogin() {
    setPending(true)
    setDemoSession(DEMO_DEFAULT_USER)
    router.push("/dashboard")
  }

  return (
    <>
      <AuthModeTabs active="giris" />
      <AuthHeader
        title="ProofEra'ya Giriş Yapın"
        description={
          <>
            Henüz hesabınız yok mu?{" "}
            <Link href="/kayit" className="font-medium text-primary underline-offset-4 hover:underline">
              Kayıt Olun
            </Link>
          </>
        }
      />
      <SocialButtons disabled={pending} onError={setFormError} />
      <form noValidate onSubmit={onSubmit}>
        <FieldGroup className="gap-5">
          {formError && (
            <Alert variant="destructive">
              <AlertCircleIcon />
              <AlertDescription>{formError}</AlertDescription>
            </Alert>
          )}
          <Field data-invalid={!!errors.email || undefined}>
            <FieldLabel htmlFor="sign-in-email">E-posta Adresi</FieldLabel>
            <Input
              id="sign-in-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="ogrenci@proofera.com"
              autoFocus
              className="h-9"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value)
                setErrors((current) => ({ ...current, email: undefined }))
              }}
              aria-invalid={!!errors.email || undefined}
              aria-describedby={errors.email ? "sign-in-email-error" : undefined}
            />
            <FieldError id="sign-in-email-error">{errors.email}</FieldError>
          </Field>
          <Field data-invalid={!!errors.password || undefined}>
            <div className="flex items-center justify-between">
              <FieldLabel htmlFor="sign-in-password">Şifre</FieldLabel>
              <Link
                href="/sifremi-unuttum"
                className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                Şifrenizi mi unuttunuz?
              </Link>
            </div>
            <PasswordInput
              id="sign-in-password"
              name="password"
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value)
                setErrors((current) => ({ ...current, password: undefined }))
              }}
              aria-invalid={!!errors.password || undefined}
              aria-describedby={errors.password ? "sign-in-password-error" : undefined}
            />
            <FieldError id="sign-in-password-error">{errors.password}</FieldError>
          </Field>

          <div className="flex flex-col gap-2.5">
            <Button type="submit" size="lg" className="h-9 w-full" disabled={pending}>
              {pending && <Spinner data-icon="inline-start" />}
              {pending ? "Giriş yapılıyor..." : "Giriş Yap"}
            </Button>

            <Button
              type="button"
              variant="secondary"
              size="lg"
              className="h-9 w-full border border-primary/25 bg-primary/8 text-primary hover:bg-primary/15"
              disabled={pending}
              onClick={handleQuickDemoLogin}
            >
              <ZapIcon data-icon="inline-start" />
              Demo Hesapla Hızlı Giriş
            </Button>
          </div>
        </FieldGroup>
      </form>
    </>
  )
}
