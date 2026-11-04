import { Suspense } from "react"

import { Wordmark } from "@/components/brand/wordmark"
import { Container } from "@/components/layout/container"
import { MobileNav } from "@/components/layout/mobile-nav"
import { NavLinks, NavList } from "@/components/layout/nav-links"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between">
        <Wordmark />
        {/* usePathname suspends on dynamic routes under Cache Components. */}
        <Suspense fallback={<NavList />}>
          <NavLinks />
        </Suspense>
        <MobileNav />
      </Container>
    </header>
  )
}
