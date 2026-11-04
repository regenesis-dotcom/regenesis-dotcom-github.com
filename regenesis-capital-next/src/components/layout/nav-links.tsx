"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { siteConfig } from "@/config/site"

const linkClass =
  "relative flex h-16 items-center text-sm text-muted-foreground transition-colors hover:text-foreground " +
  "after:absolute after:inset-x-0 after:-bottom-px after:h-px after:origin-left after:scale-x-0 after:bg-brand after:transition-transform " +
  "data-[active=true]:text-foreground data-[active=true]:after:scale-x-100"

// Rendered without a pathname as the Suspense fallback (see SiteHeader).
export function NavList({ active }: { active?: string }) {
  return (
    <nav className="hidden items-center gap-8 md:flex">
      {siteConfig.nav.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          data-active={active?.startsWith(item.href) ?? false}
          className={linkClass}
        >
          {item.title}
        </Link>
      ))}
    </nav>
  )
}

export function NavLinks() {
  return <NavList active={usePathname()} />
}
