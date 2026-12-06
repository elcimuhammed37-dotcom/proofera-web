import { type ComponentPropsWithoutRef, type ReactNode } from "react"
import { ArrowRightIcon } from "@radix-ui/react-icons"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface BentoGridProps extends ComponentPropsWithoutRef<"div"> {
  children: ReactNode
  className?: string
}

interface BentoCardProps extends ComponentPropsWithoutRef<"div"> {
  name: string
  className?: string
  background?: ReactNode
  Icon?: React.ElementType
  description: string
  href?: string
  cta?: string
}

const BentoGrid = ({ children, className, ...props }: BentoGridProps) => {
  return (
    <div
      className={cn("grid w-full grid-cols-3 gap-6", className)}
      {...props}
    >
      {children}
    </div>
  )
}

const BentoCard = ({
  name,
  className,
  background,
  Icon,
  description,
  href,
  cta,
  ...props
}: BentoCardProps) => (
  <div
    key={name}
    className={cn(
      "relative col-span-3 flex flex-col justify-between overflow-hidden rounded-2xl border bg-card p-8",
      className
    )}
    {...props}
  >
    {background && <div>{background}</div>}
    <div className="flex flex-col gap-3">
      {Icon && <Icon className="size-8 text-primary" />}
      <h3 className="text-xl font-semibold tracking-tight text-foreground">
        {name}
      </h3>
      <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
        {description}
      </p>
    </div>

    {href && cta && (
      <div className="mt-6 flex items-center">
        <Button variant="link" size="sm" className="p-0" render={<a href={href} />} nativeButton={false}>
          {cta}
          <ArrowRightIcon className="ms-2 h-4 w-4 rtl:rotate-180" />
        </Button>
      </div>
    )}
  </div>
)

export { BentoCard, BentoGrid }
