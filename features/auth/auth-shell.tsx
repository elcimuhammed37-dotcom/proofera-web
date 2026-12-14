import { ArrowUpRightIcon, CheckIcon } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { BrandLogo } from "@/components/chronicle/brand-logo"
import { cn } from "@/lib/utils"

import { VALUE_PROPOSITION } from "@/features/landing/proofera-data"

const POINTS = [
  "Projeleriniz güvenilirlik düzeyine göre sınıflandırılmış kanıtlara dönüşür",
  "Gerçek sektör senaryolarına dayalı iş simülasyonları ve dinamik mülakat",
  "Şirketler yeteneğinizi paylaşılabilir profil ve QR kod üzerinden keşfeder",
]
const PANEL = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/auth/panel.webp`
const DEMO_NOTE = "Demo modu: Herhangi bir e-posta ve şifreyle ya da tek tıkla hızlı giriş butonunu kullanarak panele geçebilirsiniz."

/**
 * Orijinal bölünmüş giriş/kayıt çerçevesi: geniş ekranlarda solda görsel panel,
 * sağda form ve üstte tanıtım sayfası bağlantısı.
 */
export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-svh bg-background lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <aside className="relative isolate hidden flex-col justify-between overflow-hidden bg-(--auth-panel) p-10 text-(--auth-panel-foreground) lg:flex">
        <Image src={PANEL} alt="" fill sizes="42vw" className="-z-10 object-cover" priority />
        <Link href="/landing" className="w-fit">
          <BrandLogo markClassName="size-7" />
        </Link>
        <div className="mt-auto flex max-w-md flex-col gap-6 pb-10">
          <p className="text-2xl leading-snug font-semibold tracking-tight text-balance">
            {VALUE_PROPOSITION}
          </p>
          <ul className="flex flex-col gap-3 text-sm opacity-85">
            {POINTS.map((point) => (
              <li key={point} className="flex gap-3">
                <CheckIcon className="mt-0.5 size-4 shrink-0" aria-hidden />
                {point}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex items-end justify-between gap-4 text-xs">
          <p className="opacity-70">{DEMO_NOTE}</p>
        </div>
      </aside>

      <main className="flex flex-col px-4 py-6 sm:px-8">
        <div className="flex items-center justify-between gap-4">
          <Link href="/landing" className="w-fit lg:invisible">
            <BrandLogo markClassName="size-7" />
          </Link>
          <Link
            href="/landing"
            className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-muted/40 px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:bg-primary/5 hover:text-foreground"
          >
            Tanıtım Sayfasını İncele
            <ArrowUpRightIcon className="size-3.5" aria-hidden />
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center py-8">
          <div className="w-full max-w-sm">{children}</div>
        </div>
        <div className="flex flex-col items-center gap-2 lg:hidden">
          <p className="max-w-sm text-center text-xs text-muted-foreground">{DEMO_NOTE}</p>
        </div>
      </main>
    </div>
  )
}

export function AuthModeTabs({ active }: { active: "giris" | "kayit" }) {
  return (
    <div role="navigation" aria-label="Kimlik doğrulama sekmeleri" className="mb-6 grid grid-cols-2 gap-1 rounded-xl bg-muted p-1">
      <Link
        href="/giris"
        aria-current={active === "giris" ? "page" : undefined}
        className={cn(
          "rounded-lg py-1.5 text-center text-sm font-medium transition-all",
          active === "giris" ? "bg-background text-foreground shadow-xs" : "text-muted-foreground hover:text-foreground"
        )}
      >
        Giriş Yap
      </Link>
      <Link
        href="/kayit"
        aria-current={active === "kayit" ? "page" : undefined}
        className={cn(
          "rounded-lg py-1.5 text-center text-sm font-medium transition-all",
          active === "kayit" ? "bg-background text-foreground shadow-xs" : "text-muted-foreground hover:text-foreground"
        )}
      >
        Kayıt Ol
      </Link>
    </div>
  )
}

export function AuthHeader({ title, description }: { title: string; description: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-1.5">
      <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  )
}
