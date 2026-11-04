import type { Metadata } from "next";

import { Plate } from "@/components/brand/plate";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { CtaBand } from "@/components/sections/cta-band";
import { KeyFigures } from "@/components/sections/key-figures";
import { Section } from "@/components/sections/section";
import { leadership, principles } from "@/content/firm";

export const metadata: Metadata = { title: "Firm" };

export default function FirmPage() {
  return (
    <>
      <PageHeader
        eyebrow="The firm"
        title="A holding platform for long-duration capital."
        lede="Regenesis Capital sits above its investment platforms: it sets the standard of underwriting, allocates capital between them, and answers to investors for all of it."
      />
      <Container className="py-10">
        <Plate label="Photography — 21:9" className="aspect-[21/9]" />
      </Container>
      <KeyFigures />
      <Section index="01" eyebrow="Principles" title="How the firm holds capital.">
        <div className="grid border-t border-l sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p, i) => (
            <div key={p.title} className="flex min-h-64 flex-col gap-6 border-r border-b p-6 md:p-8">
              <span className="text-sm text-muted-foreground tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <p className="font-heading text-2xl tracking-tight">{p.title}</p>
              <p className="mt-auto text-sm leading-relaxed text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section index="02" eyebrow="Leadership" title="The partnership.">
        <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {leadership.map((person, i) => (
            <li key={i} className="flex flex-col gap-4">
              <Plate label="Portrait — 4:5" className="aspect-[4/5]" />
              <div>
                <p className="font-heading text-xl tracking-tight">{person.name}</p>
                <p className="text-sm text-muted-foreground">{person.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand />
    </>
  );
}
