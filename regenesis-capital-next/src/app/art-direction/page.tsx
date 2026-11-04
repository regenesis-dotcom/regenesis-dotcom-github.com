import type { Metadata } from "next";

import { ConstructionMark } from "@/components/brand/construction-mark";
import { Eyebrow, Marker } from "@/components/brand/eyebrow";
import { Plate } from "@/components/brand/plate";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/sections/section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const metadata: Metadata = {
  title: "Art direction",
  robots: { index: false, follow: false },
};

const palette = [
  { token: "--background", name: "Black", hex: "#000000", role: "Every surface" },
  { token: "--foreground", name: "Ink", hex: "#f4f4f2", role: "Type, rules at 14%, primary button" },
  { token: "--muted-foreground", name: "Graphite", hex: "#a3a3a0", role: "Secondary text, labels" },
  { token: "--card", name: "Carbon", hex: "#0a0a0a", role: "Raised panels, hover fills" },
  { token: "--brand", name: "Emerald", hex: "#10b981", role: "Marker, active state, focus — sparingly" },
];

const ramp = [
  { token: "--chart-1", hex: "#047857", label: "Senior" },
  { token: "--chart-2", hex: "#10b981", label: "Mezzanine" },
  { token: "--chart-3", hex: "#34d399", label: "Preferred" },
  { token: "--chart-4", hex: "#a7f3d0", label: "Common" },
];

const typeScale = [
  { name: "Display", spec: "Suisse Intl Light · 100 / 0.96 · −2.5%", className: "font-heading text-7xl leading-[0.96] tracking-[-0.025em]" },
  { name: "Heading", spec: "Suisse Intl Light · 48 / 1.02 · −2%", className: "font-heading text-5xl leading-[1.02] tracking-[-0.02em]" },
  { name: "Title", spec: "Suisse Intl Light · 24 / 1.2 · −1%", className: "font-heading text-2xl tracking-tight" },
  { name: "Body", spec: "Geist · 18 / 1.7", className: "text-lg leading-[1.7]" },
  { name: "Label", spec: "Geist · 11 · uppercase · +14%", className: "text-[0.7rem] tracking-[0.14em] uppercase" },
];

const rules = [
  "One accent. Emerald marks state, never decoration; if two things on screen are green, one is wrong.",
  "Hairlines, not boxes. Structure comes from 1px rules at 14% ink; cells share borders like a printed fact sheet.",
  "Light display, quiet body. Suisse Light carries the voice; Geist carries the reading.",
  "Figures are typography. Numbers set in the display face, tabular, with the label beneath.",
  "No stock imagery. Until photography is commissioned, plates hold the space at the final ratio.",
  "Motion is construction. Things draw in like a pen on paper, once; nothing loops except the marker.",
];

export default function ArtDirectionPage() {
  return (
    <>
      <PageHeader
        eyebrow="Internal"
        title="Art direction."
        lede="The system every template draws from. Change a token here and in globals.css, never in a component."
      />
      <Section index="01" eyebrow="Principles" title="Six rules.">
        <ol className="grid border-t border-l md:grid-cols-2 lg:grid-cols-3">
          {rules.map((rule, i) => (
            <li key={i} className="flex min-h-48 flex-col gap-6 border-r border-b p-6">
              <span className="text-sm text-muted-foreground tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <p className="leading-relaxed">{rule}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section index="02" eyebrow="Colour" title="Ink on black, one emerald.">
        <div className="grid border-t border-l sm:grid-cols-2 lg:grid-cols-5">
          {palette.map((c) => (
            <div key={c.token} className="flex flex-col border-r border-b">
              <div className="h-40 border-b" style={{ background: c.hex }} />
              <div className="flex flex-col gap-1 p-4 text-sm">
                <p className="font-heading text-xl tracking-tight">{c.name}</p>
                <p className="font-mono text-xs text-muted-foreground">
                  {c.hex} · {c.token}
                </p>
                <p className="text-muted-foreground">{c.role}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-4">
          <p className="text-[0.7rem] tracking-[0.14em] text-muted-foreground uppercase">
            Seniority ramp — data only, validated monotone on black
          </p>
          <div className="grid grid-cols-4 gap-[2px]">
            {ramp.map((r) => (
              <div key={r.token} className="flex flex-col gap-3">
                <div className="h-16" style={{ background: r.hex }} />
                <p className="text-sm">{r.label}</p>
                <p className="font-mono text-xs text-muted-foreground">{r.hex}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>
      <Section index="03" eyebrow="Type" title="Suisse Intl Light and Geist.">
        <div className="border-b">
          {typeScale.map((t) => (
            <div key={t.name} className="grid gap-4 border-t py-8 md:grid-cols-12 md:items-baseline">
              <div className="md:col-span-3">
                <p className="text-sm">{t.name}</p>
                <p className="font-mono text-xs text-muted-foreground">{t.spec}</p>
              </div>
              <p className={`md:col-span-9 ${t.className} truncate`}>Patient capital</p>
            </div>
          ))}
        </div>
      </Section>
      <Section index="04" eyebrow="Motifs" title="Marker, rule, plate, construction.">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex flex-col gap-6 border p-6">
            <p className="text-[0.7rem] tracking-[0.14em] text-muted-foreground uppercase">Eyebrow & marker</p>
            <Eyebrow index="01">Section label</Eyebrow>
            <Eyebrow breathe>Live status</Eyebrow>
            <p className="flex items-center gap-3 text-sm">
              <Marker /> Active
              <Marker className="ml-4 border border-brand bg-transparent" /> Forming
            </p>
          </div>
          <div className="flex flex-col gap-6 border p-6">
            <p className="text-[0.7rem] tracking-[0.14em] text-muted-foreground uppercase">Plate</p>
            <Plate label="Photography — 16:9" className="aspect-video" />
          </div>
          <div className="border p-6 md:col-span-2">
            <p className="mb-6 text-[0.7rem] tracking-[0.14em] text-muted-foreground uppercase">
              Construction mark — reload to replay
            </p>
            <ConstructionMark id="ad-mark" className="mx-auto max-w-2xl" />
          </div>
        </div>
      </Section>
      <Section index="05" eyebrow="Components" title="shadcn/ui, restyled by token.">
        <div className="flex flex-col gap-8 border p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <Button className="h-11 px-5">Primary</Button>
            <Button variant="outline" className="h-11 px-5">Outline</Button>
            <Button variant="ghost" className="h-11 px-5">Ghost</Button>
            <Button variant="link">Link</Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Badge>Default</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="secondary">Secondary</Badge>
          </div>
          <Input placeholder="Email address" className="h-11 max-w-sm" />
        </div>
      </Section>
    </>
  );
}
