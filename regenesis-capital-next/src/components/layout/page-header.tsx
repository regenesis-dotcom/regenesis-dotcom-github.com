import { Eyebrow } from "@/components/brand/eyebrow"
import { Container } from "@/components/layout/container"

// Opening band for every interior page: eyebrow, display title, lede.
export function PageHeader({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: string
  title: string
  lede?: string
  children?: React.ReactNode
}) {
  return (
    <section className="border-b">
      <Container className="grid gap-10 pt-20 pb-16 md:grid-cols-12 md:pt-28 md:pb-20">
        <div className="flex flex-col gap-8 md:col-span-8">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="font-heading text-5xl leading-[0.98] tracking-[-0.02em] text-balance md:text-7xl">
            {title}
          </h1>
        </div>
        {lede && (
          <p className="self-end text-lg leading-relaxed text-pretty text-muted-foreground md:col-span-4">
            {lede}
          </p>
        )}
        {children && <div className="md:col-span-12">{children}</div>}
      </Container>
    </section>
  )
}
