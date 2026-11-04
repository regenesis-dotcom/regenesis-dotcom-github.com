import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Eyebrow } from "@/components/brand/eyebrow";
import { Plate } from "@/components/brand/plate";
import { Container } from "@/components/layout/container";
import { InsightList } from "@/components/sections/insight-list";
import { Section } from "@/components/sections/section";
import { getInsight, insights } from "@/content/insights";

// Every insight is prerendered below; navigation waits for that page rather than
// flashing a skeleton shell, so opt out of instant-navigation validation.
export const instant = false;

export function generateStaticParams() {
  return insights.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const insight = getInsight((await params).slug);
  return insight ? { title: insight.title, description: insight.excerpt } : {};
}

export default async function InsightPage({ params }: PageProps<"/insights/[slug]">) {
  const insight = getInsight((await params).slug);
  if (!insight) notFound();

  return (
    <>
      <article className="border-b">
        <Container className="pt-20 pb-24 md:pt-28">
          <header className="mx-auto flex max-w-3xl flex-col gap-8">
            <Eyebrow>{insight.category}</Eyebrow>
            <h1 className="font-heading text-4xl leading-[1.02] tracking-[-0.02em] text-balance md:text-6xl">
              {insight.title}
            </h1>
            <p className="flex gap-4 border-y py-4 text-sm text-muted-foreground">
              <span>{insight.date}</span>
              <span aria-hidden="true">·</span>
              <span>{insight.readingTime} read</span>
            </p>
          </header>
          <Plate label="Feature image — 16:9" className="mx-auto my-14 aspect-video max-w-5xl" />
          <div className="mx-auto flex max-w-2xl flex-col gap-6 text-lg leading-[1.7] text-pretty">
            <p className="font-heading text-2xl leading-snug tracking-tight">{insight.excerpt}</p>
            {insight.body.map((paragraph, i) => (
              <p key={i} className="text-foreground/85">
                {paragraph}
              </p>
            ))}
          </div>
        </Container>
      </article>
      <Section eyebrow="Insights" title="Further reading.">
        <InsightList items={insights.filter((i) => i.slug !== insight.slug)} />
      </Section>
    </>
  );
}
