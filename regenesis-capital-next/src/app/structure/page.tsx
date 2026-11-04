import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { CapitalStack } from "@/components/sections/capital-stack";
import { CtaBand } from "@/components/sections/cta-band";
import { OrgChart } from "@/components/sections/org-chart";
import { Section } from "@/components/sections/section";

export const metadata: Metadata = { title: "Structure" };

const responsibilities = [
  { title: "Capital allocation", body: "Sets each platform's commitment and rebalances between them." },
  { title: "Risk and compliance", body: "One framework, one set of controls, applied to every vehicle." },
  { title: "Investor reporting", body: "Consolidated reporting at the holding level, with platform detail beneath." },
];

export default function StructurePage() {
  return (
    <>
      <PageHeader
        eyebrow="Structure"
        title="How the firm is organised, and where it invests."
        lede="A single holding company governs a set of platforms. Each platform invests at a defined layer of the capital structure through its own vehicles."
      />
      <Section
        index="01"
        eyebrow="Organisation"
        title="Holding company, platforms, vehicles."
        lede="Three levels. Governance lives at the top; mandates in the middle; capital is committed at the base."
      >
        <OrgChart />
      </Section>
      <Section
        index="02"
        eyebrow="Capital stack"
        title="Each platform owns a layer of the claim."
        lede="From the first claim on a company's assets to the residual one. The higher the claim, the lower the risk and the return."
      >
        <CapitalStack />
      </Section>
      <Section index="03" eyebrow="The holding level" title="What sits above the platforms.">
        <div className="grid border-t border-l md:grid-cols-3">
          {responsibilities.map((r) => (
            <div key={r.title} className="flex min-h-56 flex-col gap-6 border-r border-b p-6 md:p-8">
              <p className="font-heading text-2xl tracking-tight">{r.title}</p>
              <p className="mt-auto text-sm leading-relaxed text-muted-foreground">{r.body}</p>
            </div>
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
