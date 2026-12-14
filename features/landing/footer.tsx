import { BrandLogo } from "@/components/chronicle/brand-logo"

export function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <a href="#top" aria-label="ProofEra Ana Sayfa">
          <BrandLogo markClassName="size-6" className="text-sm" />
        </a>
        <p className="text-xs text-muted-foreground">
          &copy; 2026 ProofEra. Genç yetenekleri ve şirketleri somut kanıtla buluşturan kariyer platformu.
        </p>
      </div>
    </footer>
  )
}
