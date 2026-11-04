import { Eyebrow } from "@/components/brand/eyebrow"
import { Container } from "@/components/layout/container"
import { cn } from "@/lib/utils"

// Numbered section: eyebrow index, display heading, optional lede and action.
export function Section({
  id,
  index,
  eyebrow,
  title,
  lede,
  action,
  className,
  children,
}: {
  id?: string
  index?: string
  eyebrow: string
  title: string
  lede?: string
  action?: React.ReactNode
  className?: string
  children?: React.ReactNode
}) {
  return (
    <section id={id} className={cn("scroll-mt-16 border-b", className)}>
      <Container className="py-20 md:py-28">
        <div className="mb-12 grid gap-6 md:mb-16 md:grid-cols-12 md:items-end">
          <div className="flex flex-col gap-6 md:col-span-7">
            <Eyebrow index={index}>{eyebrow}</Eyebrow>
            <h2 className="font-heading text-3xl leading-[1.02] tracking-[-0.02em] text-balance md:text-5xl">
              {title}
            </h2>
          </div>
          {(lede || action) && (
            <div className="flex flex-col items-start gap-6 md:col-span-4 md:col-start-9">
              {lede && <p className="leading-relaxed text-pretty text-muted-foreground">{lede}</p>}
              {action}
            </div>
          )}
        </div>
        {children}
      </Container>
    </section>
  )
}
