"use client"

import { MenuIcon } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

import { BrandLogo } from "@/components/chronicle/brand-logo"
import { Button, buttonVariants } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { useDemoSession } from "@/lib/demo-session"
import { cn } from "@/lib/utils"

import { NAV_LINKS } from "./proofera-data"

export function LandingNavbar() {
  const [open, setOpen] = useState(false)
  const session = useDemoSession()

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          aria-label="ProofEra Ana Sayfa"
        >
          <BrandLogo markClassName="size-7" />
        </a>

        <nav aria-label="Ana Menü" className="hidden items-center gap-2 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-3.5 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 md:flex">
            {session ? (
              <Link href="/dashboard" className={buttonVariants()}>
                Panele Dön
              </Link>
            ) : (
              <>
                <Link href="/giris" className={buttonVariants({ variant: "ghost" })}>
                  Giriş Yap
                </Link>
                <Link href="/kayit" className={buttonVariants()}>
                  Kayıt Ol
                </Link>
              </>
            )}
          </div>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger render={<Button variant="ghost" size="icon" className="md:hidden" aria-label="Menüyü aç" />}>
              <MenuIcon />
            </SheetTrigger>
            <SheetContent side="right" className="w-full gap-0 sm:max-w-xs">
              <SheetHeader className="border-b">
                <SheetTitle>
                  <BrandLogo />
                </SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobil Menü" className="flex flex-col p-3">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="rounded-md px-3 py-2.5 text-base font-medium transition-colors hover:bg-muted"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
              <Separator />
              <div className="flex flex-col gap-2 p-4">
                {session ? (
                  <Link href="/dashboard" className={cn(buttonVariants({ size: "lg" }), "w-full")}>
                    Panele Dön
                  </Link>
                ) : (
                  <>
                    <Link href="/kayit" className={cn(buttonVariants({ size: "lg" }), "w-full")}>
                      Kayıt Ol
                    </Link>
                    <Link href="/giris" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "w-full")}>
                      Giriş Yap
                    </Link>
                  </>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
