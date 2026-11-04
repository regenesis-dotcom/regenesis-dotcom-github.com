// Placeholder content — replace before launch. Only Regenesis Ventures and its
// longevity mandate are real; Platforms II and III are template stand-ins.

export type Platform = {
  slug: string
  index: string
  name: string
  mandate: string
  summary: string
  status: "Active" | "Forming"
  focus: string[]
  vehicles: string[]
}

export const platforms: Platform[] = [
  {
    slug: "ventures",
    index: "01",
    name: "Regenesis Ventures",
    mandate: "Longevity venture capital",
    summary:
      "Early-stage investment in companies extending healthy human lifespan. This summary stands in for the platform's stage focus, check size, and geography.",
    status: "Active",
    focus: ["Seed", "Series A", "Therapeutics", "Diagnostics", "Platforms"],
    vehicles: ["Fund I", "Co-investment"],
  },
  {
    slug: "growth",
    index: "02",
    name: "Platform II",
    mandate: "Growth equity",
    summary:
      "Template platform. Minority and structured equity positions in later-stage companies — replace with the second platform's mandate.",
    status: "Forming",
    focus: ["Series B+", "Structured equity", "Secondaries"],
    vehicles: ["Fund I", "Separate accounts"],
  },
  {
    slug: "credit",
    index: "03",
    name: "Platform III",
    mandate: "Private credit",
    summary:
      "Template platform. Senior and junior lending alongside the equity platforms — replace with the third platform's mandate.",
    status: "Forming",
    focus: ["Senior secured", "Venture debt", "Mezzanine"],
    vehicles: ["Credit Fund I"],
  },
]

export function getPlatform(slug: string) {
  return platforms.find((p) => p.slug === slug)
}
