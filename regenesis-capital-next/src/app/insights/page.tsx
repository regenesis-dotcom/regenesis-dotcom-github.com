import type { Metadata } from "next";
import Link from "next/link";

import { Plate } from "@/components/brand/plate";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { InsightList } from "@/components/sections/insight-list";
import { insights } from "@/content/insights";

export const metadata: Metadata = { title: "Insights" };

export default function InsightsPage() {
  const [featured, ...rest] = insights;
  return (
    <>
      <PageHeader
        eyebrow="Insights"
        title="Research and perspectives."
        lede="Outlooks, notes, and longer perspectives from across the firm's platforms."
      />
      <section className="border-b">
        <Container className="py-20 md:py-28">
          <Link href={`/insights/${featured.slug}`} className="group grid gap-8 md:grid-cols-12 md:items-end">
            <Plate label="Feature image — 16:9" className="aspect-video md:col-span-7" />
            <div className="flex flex-col gap-5 md:col-span-5">
              <p className="text-[0.7rem] tracking-[0.14em] text-muted-foreground uppercase">
                Featured · {featured.category} · {featured.date}
              </p>
              <p className="font-heading text-4xl leading-[1.02] tracking-[-0.02em] text-balance transition-colors group-hover:text-brand md:text-5xl">
                {featured.title}
              </p>
              <p className="leading-relaxed text-muted-foreground">{featured.excerpt}</p>
            </div>
          </Link>
          <div className="mt-20">
            <InsightList items={rest} />
          </div>
        </Container>
      </section>
    </>
  );
}
