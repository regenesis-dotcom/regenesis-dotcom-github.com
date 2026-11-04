export const siteConfig = {
  name: "Regenesis Capital",
  tagline: "Patient capital, structured for the long term.",
  description:
    "Regenesis Capital is the holding platform for Regenesis Ventures and the firm's investment activity across the capital structure.",
  url: "https://regenesisventures.com",
  nav: [
    { title: "Firm", href: "/firm" },
    { title: "Structure", href: "/structure" },
    { title: "Platforms", href: "/platforms" },
    { title: "Insights", href: "/insights" },
    { title: "Contact", href: "/contact" },
  ],
  legal: [
    { title: "Legal notices", href: "/legal#notices" },
    { title: "Privacy", href: "/legal#privacy" },
    { title: "Disclosures", href: "/legal#disclosures" },
  ],
} as const

export type NavItem = (typeof siteConfig.nav)[number]
