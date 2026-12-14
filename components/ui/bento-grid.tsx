import { type ComponentPropsWithoutRef, type ReactNode } from "react"
import { ArrowRightIcon } from "@radix-ui/react-icons"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface BentoGridProps extends ComponentPropsWithoutRef<"div"> {
  children: ReactNode
  className?: string
}

interface BentoCardProps extends ComponentPropsWithoutRef<"div"> {
  name: string
  className?: string
  background?: ReactNode
  Icon?: React.ElementType
  eyebrow?: string
  description: string
  href?: string
  cta?: string
}

const BentoGrid = ({ children, className, ...props }: BentoGridProps) => {
  return (
    <div className={cn("grid w-full grid-cols-3 gap-5", className)} {...props}>
      {children}
    </div>
  )
}

const BentoCard = ({
  name,
  className,
  background,
  Icon,
  eyebrow,
  description,
  href,
  cta,
  ...props
}: BentoCardProps) => (
  <div
    key={name}
    className={cn(
      "group relative col-span-3 flex flex-col justify-between overflow-hidden rounded-2xl border border-border/80 bg-card p-6 shadow-(--surface-shadow) transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-(--surface-shadow-raised) sm:p-7",
      className
    )}
    {...props}
  >
    {background && <div className="mb-5">{background}</div>}

    <div className="relative z-10 flex flex-col gap-2.5">
      <div className="flex items-center gap-2.5">
        {Icon && (
          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15 transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            <Icon className="size-4.5" />
          </span>
        )}
        {eyebrow && (
          <span className="font-mono text-[11px] font-semibold tracking-wider text-primary uppercase">
            {eyebrow}
          </span>
        )}
      </div>

      <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground sm:text-xl">
        {name}
      </h3>
      <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
        {description}
      </p>
    </div>

    {href && cta && (
      <div className="mt-5 flex items-center">
        <Button variant="link" size="sm" className="p-0" render={<a href={href} />} nativeButton={false}>
          {cta}
          <ArrowRightIcon className="ms-1.5 h-4 w-4 rtl:rotate-180" />
        </Button>
      </div>
    )}
  </div>
)

export { BentoCard, BentoGrid }
