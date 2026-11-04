import { cn } from "@/lib/utils"

// The emerald square from the landing page's "Coming soon" tag.
export function Marker({ breathe = false, className }: { breathe?: boolean; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("inline-block size-[0.7em] shrink-0 bg-brand", breathe && "animate-breathe", className)}
    />
  )
}

export function Eyebrow({
  index,
  children,
  breathe,
  className,
}: {
  index?: string
  children: React.ReactNode
  breathe?: boolean
  className?: string
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-xs tracking-[0.18em] text-foreground uppercase",
        className
      )}
    >
      <Marker breathe={breathe} />
      {index && <span className="text-muted-foreground tabular-nums">{index}</span>}
      <span>{children}</span>
    </p>
  )
}
