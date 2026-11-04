import Link from "next/link";

import { Button } from "@/components/ui/button";
import { CapitalStack } from "@/components/sections/capital-stack";
import { CtaBand } from "@/components/sections/cta-band";
import { Hero } from "@/components/sections/hero";
import { InsightList } from "@/components/sections/insight-list";
import { KeyFigures } from "@/components/sections/key-figures";
import { OrgChart } from "@/components/sections/org-chart";
import { PlatformGrid } from "@/components/sections/platform-grid";
import { Section } from "@/components/sections/section";

function MoreLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Button nativeButton={false} render={<Link href={href} />} variant="outline" className="h-10 px-4">
      {children}
    </Button>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <KeyFigures />
      <Section
        index="01"
        eyebrow="Structure"
        title="One holding company. Platforms across the capital structure."
        lede="Regenesis Capital allocates capital, governs, and reports. Each platform runs its own mandate and vehicles."
        action={<MoreLink href="/structure">Explore the structure</MoreLink>}
      >
        <OrgChart />
      </Section>
      <Section
        index="02"
        eyebrow="Capital structure"
        title="Positioned by claim, from senior debt to common equity."
        lede="Every platform maps to a layer of the capital stack, so the firm can hold risk where it is best paid."
      >
        <CapitalStack />
      </Section>
      <Section
        index="03"
        eyebrow="Platforms"
        title="Three mandates, one standard of underwriting."
        action={<MoreLink href="/platforms">All platforms</MoreLink>}
      >
        <PlatformGrid />
      </Section>
      <Section
        index="04"
        eyebrow="Insights"
        title="Research and perspectives."
        action={<MoreLink href="/insights">All insights</MoreLink>}
      >
        <InsightList />
      </Section>
      <CtaBand />
    </>
  );
}
