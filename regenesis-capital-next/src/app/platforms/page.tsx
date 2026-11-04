import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { CtaBand } from "@/components/sections/cta-band";
import { PlatformGrid } from "@/components/sections/platform-grid";

export const metadata: Metadata = { title: "Platforms" };

export default function PlatformsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Platforms"
        title="Three mandates, one standard of underwriting."
        lede="Each platform is a distinct investment business with its own team, vehicles, and place in the capital structure."
      />
      <section className="border-b">
        <Container className="py-20 md:py-28">
          <PlatformGrid />
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
