import Link from "next/link"

import { Wordmark } from "@/components/brand/wordmark"
import { Container } from "@/components/layout/container"
import { siteConfig } from "@/config/site"
import { platforms } from "@/content/platforms"

const columns = [
  { title: "Firm", links: siteConfig.nav.filter((l) => l.href !== "/platforms") },
  { title: "Platforms", links: platforms.map((p) => ({ title: p.name, href: `/platforms/${p.slug}` })) },
  { title: "Legal", links: siteConfig.legal },
]

export function SiteFooter() {
  return (
    <footer className="-mt-px border-t">
      <Container className="grid gap-12 py-16 md:grid-cols-12">
        <div className="flex flex-col gap-4 md:col-span-6">
          <Wordmark />
          <p className="max-w-sm text-sm text-muted-foreground">{siteConfig.tagline}</p>
        </div>
        {columns.map((col) => (
          <div key={col.title} className="md:col-span-2">
            <p className="mb-4 text-xs tracking-[0.14em] text-muted-foreground uppercase">{col.title}</p>
            <ul className="flex flex-col gap-2.5 text-sm">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-brand">
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
      <Container className="flex flex-col gap-4 border-t py-8 text-xs leading-relaxed text-muted-foreground md:flex-row md:justify-between">
        {/* Placeholder disclosure — to be drafted by counsel. */}
        <p className="max-w-3xl">
          This website is for informational purposes only and does not constitute an offer to sell, or a
          solicitation of an offer to buy, any security or investment product. Past performance is not
          indicative of future results. Figures shown are illustrative.
        </p>
        <p className="shrink-0">© {siteConfig.name}</p>
      </Container>
    </footer>
  )
}
