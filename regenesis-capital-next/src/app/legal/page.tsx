import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";

export const metadata: Metadata = { title: "Legal" };

// Placeholder text — every section to be drafted by counsel.
const sections = [
  { id: "notices", title: "Legal notices", body: "Publisher, registered office, registration numbers, and regulatory status." },
  { id: "privacy", title: "Privacy", body: "What personal data the site collects, on what basis, for how long, and how to exercise your rights." },
  { id: "disclosures", title: "Disclosures", body: "Regulatory disclosures, risk warnings, and the basis on which figures on this site are presented." },
];

export default function LegalPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Notices, privacy, and disclosures." />
      <Container className="grid gap-12 py-20 md:grid-cols-12 md:py-28">
        <nav className="flex flex-col gap-3 text-sm md:sticky md:top-28 md:col-span-3 md:self-start">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="text-muted-foreground transition-colors hover:text-foreground">
              {s.title}
            </a>
          ))}
        </nav>
        <div className="flex flex-col md:col-span-8 md:col-start-5">
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-24 border-t py-10 first:pt-0 first:border-t-0">
              <h2 className="mb-4 font-heading text-3xl tracking-tight">{s.title}</h2>
              <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">{s.body}</p>
            </section>
          ))}
        </div>
      </Container>
    </>
  );
}
