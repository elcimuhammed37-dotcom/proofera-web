"use client"

import { AlertCircleIcon, ZapIcon } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"

import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { authClient } from "@/kit/auth/auth-client"
import { StrengthMeter } from "@/kit/auth/password-strength"
import { DEMO_DEFAULT_USER, setDemoSession } from "@/lib/demo-session"

import { AuthHeader, AuthModeTabs } from "./auth-shell"
import { PasswordInput } from "./password-input"
import { SocialButtons } from "./social-buttons"
import { emailError, messageOf, passwordError } from "./validate"

type Values = { name: string; email: string; password: string }
type Errors = Partial<Record<keyof Values, string>>

export function SignUpForm() {
  const router = useRouter()
  const [values, setValues] = useState<Values>({ name: "", email: "", password: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [formError, setFormError] = useState<string>()
  const [pending, setPending] = useState(false)

  function update(field: keyof Values) {
    return (event: React.ChangeEvent<HTMLInputElement>) => {
      setValues((current) => ({ ...current, [field]: event.target.value }))
      setErrors((current) => ({ ...current, [field]: undefined }))
    }
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found: Errors = {
      name: values.name.trim() ? undefined : "Adınızı ve soyadınızı girin.",
      email: emailError(values.email),
      password: passwordError(values.password),
    }
    setErrors(found)
    setFormError(undefined)
    const first = (Object.keys(found) as (keyof Values)[]).find((key) => found[key])
    if (first) {
      event.currentTarget.querySelector<HTMLElement>(`#sign-up-${first}`)?.focus()
      return
    }
    setPending(true)
    try {
      const name = values.name.trim()
      const email = values.email.trim()
      await authClient.signUp({ name, email, password: values.password, workspace: "Öğrenci Paneli" })
      setDemoSession({ name, email })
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
      <AuthModeTabs active="kayit" />
      <AuthHeader
        title="Hesap Oluşturun"
        description={
          <>
            Zaten bir hesabınız var mı?{" "}
            <Link href="/giris" className="font-medium text-primary underline-offset-4 hover:underline">
              Giriş Yapın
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
          <Field data-invalid={!!errors.name || undefined}>
            <FieldLabel htmlFor="sign-up-name">Ad Soyad</FieldLabel>
            <Input
              id="sign-up-name"
              name="name"
              autoComplete="name"
              placeholder="Taha Elçi"
              autoFocus
              className="h-9"
              value={values.name}
              onChange={update("name")}
              aria-invalid={!!errors.name || undefined}
              aria-describedby={errors.name ? "sign-up-name-error" : undefined}
            />
            <FieldError id="sign-up-name-error">{errors.name}</FieldError>
          </Field>
          <Field data-invalid={!!errors.email || undefined}>
            <FieldLabel htmlFor="sign-up-email">E-posta Adresi</FieldLabel>
            <Input
              id="sign-up-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="ogrenci@proofera.com"
              className="h-9"
              value={values.email}
              onChange={update("email")}
              aria-invalid={!!errors.email || undefined}
              aria-describedby={errors.email ? "sign-up-email-error" : undefined}
            />
            <FieldError id="sign-up-email-error">{errors.email}</FieldError>
          </Field>
          <Field data-invalid={!!errors.password || undefined}>
            <FieldLabel htmlFor="sign-up-password">Şifre</FieldLabel>
            <PasswordInput
              id="sign-up-password"
              name="password"
              autoComplete="new-password"
              placeholder="••••••••"
              value={values.password}
              onChange={update("password")}
              aria-invalid={!!errors.password || undefined}
              aria-describedby={
                errors.password
                  ? "sign-up-password-error sign-up-password-strength"
                  : "sign-up-password-hint sign-up-password-strength"
              }
            />
            <StrengthMeter id="sign-up-password-strength" password={values.password} />
            {errors.password ? (
              <FieldError id="sign-up-password-error">{errors.password}</FieldError>
            ) : (
              <FieldDescription id="sign-up-password-hint">
                Güçlü bir parola için harf ve rakamları birlikte kullanabilirsiniz.
              </FieldDescription>
            )}
          </Field>

          <div className="flex flex-col gap-2.5">
            <Button type="submit" size="lg" className="h-9 w-full" disabled={pending}>
              {pending && <Spinner data-icon="inline-start" />}
              {pending ? "Hesap oluşturuluyor..." : "Kayıt Ol"}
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
