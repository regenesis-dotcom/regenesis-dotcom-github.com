import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { insights, type Insight } from "@/content/insights"

// Editorial index: one hairline row per piece.
export function InsightList({ items = insights }: { items?: Insight[] }) {
  return (
    <ul className="border-b">
      {items.map((item) => (
        <li key={item.slug}>
          <Link
            href={`/insights/${item.slug}`}
            className="group grid gap-3 border-t py-8 md:grid-cols-12 md:items-baseline md:gap-6"
          >
            <span className="text-sm text-muted-foreground tabular-nums md:col-span-2">{item.date}</span>
            <span className="text-[0.7rem] tracking-[0.14em] text-muted-foreground uppercase md:col-span-2">
              {item.category}
            </span>
            <span className="font-heading text-2xl tracking-tight text-balance transition-colors group-hover:text-brand md:col-span-6 md:text-3xl">
              {item.title}
            </span>
            <span className="flex items-center gap-3 text-sm text-muted-foreground md:col-span-2 md:justify-end">
              {item.readingTime}
              <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1 group-hover:text-foreground" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
