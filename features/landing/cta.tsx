import { WaitlistButton } from "./waitlist-dialog"

export function Cta() {
  return (
    <section id="erken-erisim" aria-labelledby="cta-baslik" className="border-t py-24 sm:py-32">
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
        <h2 id="cta-baslik" className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          ProofEra erken erişim listesine katılın.
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          İlk faz yazılım ve bilgisayar mühendisliği görevleriyle açılıyor. Davetiyenizi almak için e-posta adresinizi bırakın.
        </p>
        <div className="mt-10">
          <WaitlistButton variant="shimmer" size="lg">
            Bekleme Listesine Kaydol
          </WaitlistButton>
        </div>
      </div>
    </section>
  )
}
