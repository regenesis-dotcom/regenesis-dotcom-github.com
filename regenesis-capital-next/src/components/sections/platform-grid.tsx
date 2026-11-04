import Link from "next/link"
import { ArrowUpRightIcon } from "lucide-react"

import { platforms, type Platform } from "@/content/platforms"

// Hairline grid: cells share borders, as on a printed fact sheet.
export function PlatformGrid({ items = platforms }: { items?: Platform[] }) {
  return (
    <div className="grid border-t border-l md:grid-cols-3">
      {items.map((p) => (
        <Link
          key={p.slug}
          href={`/platforms/${p.slug}`}
          className="group flex min-h-[24rem] flex-col justify-between gap-10 border-r border-b p-6 transition-colors hover:bg-card md:p-8"
        >
          <div className="flex items-start justify-between">
            <span className="font-heading text-5xl text-muted-foreground/60 transition-colors group-hover:text-brand">
              {p.index}
            </span>
            <ArrowUpRightIcon className="size-5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
          </div>
          <div className="flex flex-col gap-4">
            <p className="text-[0.7rem] tracking-[0.14em] text-muted-foreground uppercase">{p.mandate}</p>
            <p className="font-heading text-3xl tracking-tight">{p.name}</p>
            <p className="text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
          </div>
        </Link>
      ))}
    </div>
  )
}
