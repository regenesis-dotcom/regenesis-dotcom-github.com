"use client"

import Link from "next/link"
import { MenuIcon } from "lucide-react"

import { Marker } from "@/components/brand/eyebrow"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { siteConfig } from "@/config/site"

export function MobileNav() {
  return (
    <Sheet>
      <SheetTrigger
        render={<Button variant="ghost" size="icon" className="md:hidden" />}
      >
        <MenuIcon />
        <span className="sr-only">Open menu</span>
      </SheetTrigger>
      <SheetContent side="right" className="bg-background">
        <SheetHeader className="h-16 justify-center border-b">
          <SheetTitle className="flex items-center gap-2.5 font-heading text-lg">
            <Marker />
            {siteConfig.name}
          </SheetTitle>
        </SheetHeader>
        <nav className="flex flex-col">
          {siteConfig.nav.map((item) => (
            <SheetClose
              key={item.href}
              nativeButton={false}
              render={<Link href={item.href} />}
              className="border-b px-4 py-4 font-heading text-2xl tracking-tight transition-colors hover:bg-muted"
            >
              {item.title}
            </SheetClose>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  )
}
