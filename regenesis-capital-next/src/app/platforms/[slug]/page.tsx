import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Marker } from "@/components/brand/eyebrow";
import { Plate } from "@/components/brand/plate";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { CtaBand } from "@/components/sections/cta-band";
import { PlatformGrid } from "@/components/sections/platform-grid";
import { Section } from "@/components/sections/section";
import { getPlatform, platforms } from "@/content/platforms";
import { capitalStack } from "@/content/structure";

// Every platform is prerendered below; navigation waits for that page rather than
// flashing a skeleton shell, so opt out of instant-navigation validation.
export const instant = false;

export function generateStaticParams() {
  return platforms.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/platforms/[slug]">): Promise<Metadata> {
  const platform = getPlatform((await params).slug);
  return platform ? { title: platform.name, description: platform.summary } : {};
}

export default async function PlatformPage({ params }: PageProps<"/platforms/[slug]">) {
  const platform = getPlatform((await params).slug);
  if (!platform) notFound();

  const layers = capitalStack.filter((l) => l.platform === platform.name);
  const facts = [
    { term: "Mandate", detail: platform.mandate },
    {
      term: "Status",
      detail: (
        <span className="flex items-center gap-2">
          <Marker className={platform.status === "Active" ? undefined : "border border-brand bg-transparent"} />
          {platform.status}
        </span>
      ),
    },
    { term: "Capital stack", detail: layers.map((l) => l.name).join(", ") || "—" },
    { term: "Vehicles", detail: platform.vehicles.join(", ") },
    { term: "Focus", detail: platform.focus.join(" · ") },
  ];

  return (
    <>
      <PageHeader eyebrow={`Platform ${platform.index}`} title={platform.name} lede={platform.summary} />
      <Container className="py-10">
        <Plate label="Photography — 21:9" className="aspect-[21/9]" />
      </Container>
      <Section index="01" eyebrow="Fact sheet" title="Mandate at a glance.">
        <dl className="border-b">
          {facts.map((f) => (
            <div key={f.term} className="grid gap-2 border-t py-5 md:grid-cols-12 md:gap-6">
              <dt className="text-[0.7rem] tracking-[0.14em] text-muted-foreground uppercase md:col-span-3">
                {f.term}
              </dt>
              <dd className="text-lg md:col-span-9">{f.detail}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section index="02" eyebrow="Platforms" title="Across the firm.">
        <PlatformGrid items={platforms.filter((p) => p.slug !== platform.slug)} />
      </Section>
      <CtaBand />
    </>
  );
}
