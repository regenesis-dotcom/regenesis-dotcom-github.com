import Link from "next/link"

import { Marker } from "@/components/brand/eyebrow"
import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"

export function Wordmark({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("flex items-center gap-2.5 font-heading text-lg leading-none tracking-tight", className)}
    >
      <Marker />
      {siteConfig.name}
    </Link>
  )
}
