import Link from "next/link"

import { Marker } from "@/components/brand/eyebrow"
import { platforms } from "@/content/platforms"
import { holding } from "@/content/structure"
import { cn } from "@/lib/utils"

// Construction-line dots mark each junction, echoing the brand drawing.
function Node() {
  return <span aria-hidden="true" className="block size-[5px] rounded-full bg-foreground" />
}

function Stub({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("flex flex-col items-center", className)}>
      <span className="h-10 w-px bg-border" />
      <Node />
    </div>
  )
}

export function OrgChart() {
  return (
    <div role="group" aria-label="Organisation chart">
      <div className="mx-auto max-w-md border bg-card p-6 text-center">
        <p className="text-[0.7rem] tracking-[0.14em] text-muted-foreground uppercase">{holding.role}</p>
        <p className="mt-3 font-heading text-3xl tracking-tight">{holding.name}</p>
        <p className="mt-2 text-sm text-muted-foreground">{holding.note}</p>
      </div>
      <Stub />
      <div className="relative grid gap-8 md:grid-cols-3 md:gap-6">
        {/* Rail joining the platform stubs, centre to centre. */}
        <span aria-hidden="true" className="absolute inset-x-[16.67%] top-0 hidden h-px bg-border md:block" />
        {platforms.map((p) => (
          <div key={p.slug} className="flex flex-col">
            <Stub className="max-md:hidden" />
            <Link
              href={`/platforms/${p.slug}`}
              className="group flex flex-1 flex-col gap-4 border p-6 transition-colors hover:border-foreground/40 hover:bg-card"
            >
              <div className="flex items-center justify-between text-[0.7rem] tracking-[0.14em] text-muted-foreground uppercase">
                <span>Platform {p.index}</span>
                <span className="flex items-center gap-2">
                  <Marker className={cn(p.status !== "Active" && "border border-brand bg-transparent")} />
                  {p.status}
                </span>
              </div>
              <p className="font-heading text-2xl tracking-tight transition-colors group-hover:text-brand">{p.name}</p>
              <p className="text-sm text-muted-foreground">{p.mandate}</p>
              <ul className="mt-auto border-t pt-4 text-sm">
                {p.vehicles.map((v) => (
                  <li key={v} className="flex items-center gap-3 py-1">
                    <span aria-hidden="true" className="h-px w-4 bg-border" />
                    {v}
                  </li>
                ))}
              </ul>
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}
