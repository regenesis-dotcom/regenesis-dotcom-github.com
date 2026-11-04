import Link from "next/link"

import { Eyebrow } from "@/components/brand/eyebrow"
import { Container } from "@/components/layout/container"
import { Button } from "@/components/ui/button"

export function CtaBand() {
  return (
    <section className="border-b">
      <Container className="grid gap-10 py-24 md:grid-cols-12 md:items-end md:py-32">
        <div className="flex flex-col gap-8 md:col-span-8">
          <Eyebrow>Contact</Eyebrow>
          <p className="font-heading text-4xl leading-[1] tracking-[-0.02em] text-balance md:text-6xl">
            Speak with the firm.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 md:col-span-4 md:justify-end">
          <Button nativeButton={false} render={<Link href="/contact" />} className="h-11 px-5">
            Get in touch
          </Button>
          <Button nativeButton={false} render={<Link href="/firm" />} variant="outline" className="h-11 px-5">
            About the firm
          </Button>
        </div>
      </Container>
    </section>
  )
}
