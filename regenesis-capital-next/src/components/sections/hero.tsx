import Link from "next/link"

import { ConstructionMark } from "@/components/brand/construction-mark"
import { Eyebrow } from "@/components/brand/eyebrow"
import { Container } from "@/components/layout/container"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/config/site"

export function Hero() {
  return (
    <section className="border-b">
      <Container className="grid gap-12 py-16 md:py-24 lg:min-h-[min(calc(100svh-4rem),56rem)] lg:grid-cols-12 lg:items-center">
        <div className="flex flex-col gap-10 lg:col-span-7">
          <Eyebrow breathe>Holding platform · Regenesis Ventures</Eyebrow>
          <h1 className="font-heading text-[clamp(3rem,7vw,6.25rem)] leading-[0.96] tracking-[-0.025em] text-balance">
            {siteConfig.tagline}
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
            {siteConfig.description}
          </p>
          <div className="flex flex-wrap gap-3">
            <Button nativeButton={false} render={<Link href="/structure" />} className="h-11 px-5">
              Our structure
            </Button>
            <Button nativeButton={false} render={<Link href="/platforms" />} variant="outline" className="h-11 px-5">
              Platforms
            </Button>
          </div>
        </div>
        {/* The landing-page construction, framed as a captioned figure. */}
        <figure className="border p-5 lg:col-span-5">
          <div className="mb-6 flex justify-between text-[0.7rem] tracking-[0.14em] text-muted-foreground uppercase">
            <span>Fig. 01</span>
            <span>Nine-point circle</span>
          </div>
          <ConstructionMark id="hero-mark" />
          <figcaption className="mt-6 text-[0.7rem] tracking-[0.14em] text-muted-foreground uppercase">
            Longevity venture capital
          </figcaption>
        </figure>
      </Container>
    </section>
  )
}
