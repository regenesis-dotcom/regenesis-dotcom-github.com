import { Container } from "@/components/layout/container"
import { keyFigures } from "@/content/firm"

export function KeyFigures() {
  return (
    <section className="border-b">
      <Container>
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {keyFigures.map((f) => (
            <div
              key={f.label}
              className="flex flex-col gap-3 border-border py-10 pr-6 max-lg:odd:border-r max-lg:even:pl-6 max-lg:nth-[n+3]:border-t lg:not-first:border-l lg:not-first:pl-8"
            >
              <dt className="order-2 text-sm text-muted-foreground">{f.label}</dt>
              <dd className="font-heading text-5xl tracking-[-0.02em] tabular-nums md:text-6xl">
                {f.value}
              </dd>
            </div>
          ))}
        </dl>
        <p className="border-t py-4 text-xs text-muted-foreground">Figures illustrative.</p>
      </Container>
    </section>
  )
}
