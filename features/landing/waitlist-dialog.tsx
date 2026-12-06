"use client"

import { CheckIcon } from "lucide-react"
import { useState, type ReactNode } from "react"

import { Button, buttonVariants } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { ShimmerButton } from "@/components/ui/shimmer-button"
import { cn } from "@/lib/utils"

export type WaitlistRole = "ogrenci" | "isveren"

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const INTERESTS = [
  { value: "yazilim-algoritma", label: "Yazılım Geliştirme ve Algoritma" },
  { value: "web-backend", label: "Backend ve Sistem Mimarisi" },
  { value: "blokzincir-web3", label: "Blokzincir ve Doğrulama Altyapısı" },
  { value: "aday-dogrulama", label: "Kurumsal Aday Doğrulama" },
]

const ROLES: { value: WaitlistRole; label: string }[] = [
  { value: "ogrenci", label: "Öğrenci / Geliştirici" },
  { value: "isveren", label: "Şirket / İşveren" },
]

function defaultInterest(role: WaitlistRole) {
  return role === "isveren" ? "aday-dogrulama" : "yazilim-algoritma"
}

/**
 * Erken erişim butonu ve modalı. Kayıtlar örnek olarak localStorage'a yazılır;
 * gerçek bir e-posta listesi servisine bağlamak için onSubmit içini değiştirin.
 */
export function WaitlistButton({
  role = "ogrenci",
  variant = "default",
  size = "default",
  className,
  children,
}: {
  role?: WaitlistRole
  variant?: "shimmer" | "default" | "outline" | "link"
  size?: "sm" | "default" | "lg"
  className?: string
  children: ReactNode
}) {
  const [open, setOpen] = useState(false)
  const [selectedRole, setSelectedRole] = useState<WaitlistRole>(role)
  const [interest, setInterest] = useState(defaultInterest(role))
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [error, setError] = useState<string>()
  const [doneEmail, setDoneEmail] = useState<string>()

  function reset() {
    setSelectedRole(role)
    setInterest(defaultInterest(role))
    setFullName("")
    setEmail("")
    setError(undefined)
    setDoneEmail(undefined)
  }

  const trigger =
    variant === "shimmer" ? (
      <ShimmerButton
        background="var(--primary)"
        shimmerColor="#a9c8f5"
        className={cn("gap-2 font-medium shadow-lg shadow-primary/20", size === "lg" ? "h-11 px-6 text-base" : size === "sm" ? "h-8 px-4 text-sm" : "h-9 px-5 text-sm", className)}
      />
    ) : (
      <button type="button" className={cn(buttonVariants({ variant, size }), size === "lg" && "h-11 px-5 text-base", className)} />
    )

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        if (next) reset()
      }}
    >
      <DialogTrigger render={trigger}>{children}</DialogTrigger>
      <DialogContent className="gap-5 p-6 sm:max-w-md">
        {doneEmail ? (
          <div role="status" className="flex flex-col items-center gap-4 py-2 text-center">
            <span className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <CheckIcon className="size-6" aria-hidden />
            </span>
            <DialogTitle className="text-lg font-semibold">Kaydınız alındı</DialogTitle>
            <DialogDescription>
              <span className="font-medium text-foreground">{doneEmail}</span> adresi erken erişim listesine eklendi. İlk faz erişimi açıldığında davetiyenizi göndereceğiz.
            </DialogDescription>
            <Button variant="outline" className="w-full" onClick={() => setOpen(false)}>
              Kapat
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <p className="text-xs font-semibold tracking-widest text-primary">ERKEN ERİŞİM</p>
              <DialogTitle className="text-xl font-semibold">Bekleme listesine kaydolun</DialogTitle>
              <DialogDescription>Platformun ilk sürümü açıldığında erişim davetiyenizi e-posta adresinize ileteceğiz.</DialogDescription>
            </DialogHeader>
            <form
              noValidate
              className="flex flex-col gap-4"
              onSubmit={(event) => {
                event.preventDefault()
                const value = email.trim()
                if (!EMAIL.test(value)) {
                  setError("Geçerli bir e-posta adresi girin (ör. ad@ornek.com).")
                  return
                }
                try {
                  const existing = JSON.parse(localStorage.getItem("proofera_waitlist") || "[]")
                  existing.push({ email: value, fullName: fullName.trim(), role: selectedRole, interest, createdAt: new Date().toISOString() })
                  localStorage.setItem("proofera_waitlist", JSON.stringify(existing))
                } catch {
                  // Depolama kapalıysa kayıt yine de onaylanır.
                }
                setDoneEmail(value)
              }}
            >
              <fieldset className="flex flex-col gap-2">
                <legend className="mb-2 text-sm font-medium">Kullanıcı Grubu</legend>
                <div className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1">
                  {ROLES.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={selectedRole === option.value}
                      onClick={() => {
                        setSelectedRole(option.value)
                        setInterest(defaultInterest(option.value))
                      }}
                      className={cn(
                        "rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors",
                        selectedRole === option.value && "bg-background text-foreground shadow-sm"
                      )}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </fieldset>

              <Field>
                <FieldLabel htmlFor="waitlist-name">
                  Ad Soyad <span className="font-normal text-muted-foreground">(İsteğe bağlı)</span>
                </FieldLabel>
                <Input id="waitlist-name" autoComplete="name" placeholder="Adınız Soyadınız" value={fullName} onChange={(event) => setFullName(event.target.value)} />
              </Field>

              <Field data-invalid={!!error || undefined}>
                <FieldLabel htmlFor="waitlist-email">E-posta Adresi</FieldLabel>
                <Input
                  id="waitlist-email"
                  type="email"
                  autoComplete="email"
                  placeholder="ad@ornek.com"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value)
                    setError(undefined)
                  }}
                  aria-invalid={!!error || undefined}
                  aria-describedby={error ? "waitlist-email-error" : undefined}
                />
                <FieldError id="waitlist-email-error">{error}</FieldError>
              </Field>

              <Field>
                <FieldLabel htmlFor="waitlist-interest">Odak Alanı</FieldLabel>
                <NativeSelect id="waitlist-interest" className="w-full" value={interest} onChange={(event) => setInterest(event.target.value)}>
                  {INTERESTS.map((option) => (
                    <NativeSelectOption key={option.value} value={option.value}>
                      {option.label}
                    </NativeSelectOption>
                  ))}
                </NativeSelect>
              </Field>

              <Button type="submit" size="lg" className="mt-1 w-full">
                Kaydı Tamamla
              </Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
