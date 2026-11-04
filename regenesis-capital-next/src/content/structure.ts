// Placeholder content — every figure here is illustrative.

export type StackLayer = {
  name: string
  priority: string
  share: number // % of a representative capital structure
  platform: string
  profile: string
}

// Ordered senior -> junior. Colors come from --chart-1..4 in the same order.
export const capitalStack: StackLayer[] = [
  {
    name: "Senior secured debt",
    priority: "First claim",
    share: 40,
    platform: "Platform III",
    profile: "Lowest risk, contractual yield",
  },
  {
    name: "Mezzanine",
    priority: "Second claim",
    share: 15,
    platform: "Platform III",
    profile: "Subordinated yield with equity kicker",
  },
  {
    name: "Preferred equity",
    priority: "Third claim",
    share: 20,
    platform: "Platform II",
    profile: "Liquidation preference, capped upside",
  },
  {
    name: "Common equity",
    priority: "Residual claim",
    share: 25,
    platform: "Regenesis Ventures",
    profile: "Highest risk, uncapped upside",
  },
]

export const holding = {
  name: "Regenesis Capital",
  role: "Holding company",
  note: "Governance, capital allocation, shared services",
}
