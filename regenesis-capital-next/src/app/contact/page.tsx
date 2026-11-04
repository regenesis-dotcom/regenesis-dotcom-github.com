import type { Metadata } from "next";
import { ArrowUpRightIcon } from "lucide-react";

import { Plate } from "@/components/brand/plate";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/sections/section";
import { contacts } from "@/content/firm";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Speak with the firm."
        lede="Route your enquiry to the right desk. Every message is read by a member of the team."
      />
      <Section index="01" eyebrow="Enquiries" title="By audience.">
        <div className="grid border-t border-l md:grid-cols-2">
          {contacts.map((c) => (
            <a
              key={c.audience}
              href={`mailto:${c.email}`}
              className="group flex min-h-56 flex-col justify-between gap-8 border-r border-b p-6 transition-colors hover:bg-card md:p-8"
            >
              <div className="flex items-start justify-between">
                <p className="font-heading text-3xl tracking-tight">{c.audience}</p>
                <ArrowUpRightIcon className="size-5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
              </div>
              <div className="flex flex-col gap-2">
                <p className="text-sm text-muted-foreground">{c.detail}</p>
                <p className="text-sm transition-colors group-hover:text-brand">{c.email}</p>
              </div>
            </a>
          ))}
        </div>
      </Section>
      <Section index="02" eyebrow="Office" title="Headquarters.">
        <div className="grid gap-8 md:grid-cols-12">
          <Plate label="Map or building — 16:9" className="aspect-video md:col-span-7" />
          <address className="flex flex-col gap-2 not-italic md:col-span-5">
            <p className="font-heading text-2xl tracking-tight">City, Country</p>
            <p className="text-muted-foreground">Street address line</p>
            <p className="text-muted-foreground">Postal code</p>
          </address>
        </div>
      </Section>
    </>
  );
}
