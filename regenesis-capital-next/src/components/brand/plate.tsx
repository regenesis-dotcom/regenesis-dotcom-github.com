import { cn } from "@/lib/utils"

// Stand-in for photography: a hairline-framed, hatched field with a caption.
// Swap for <Image> once the art is shot; keep the ratio.
export function Plate({
  label = "Photography",
  className,
}: {
  label?: string
  className?: string
}) {
  return (
    <div
      className={cn(
        "relative flex items-end overflow-hidden border bg-card p-4 text-[0.7rem] tracking-[0.14em] text-muted-foreground uppercase",
        "bg-[repeating-linear-gradient(135deg,transparent_0_11px,var(--border)_11px_12px)]",
        className
      )}
    >
      <span className="bg-card px-1.5 py-0.5">{label}</span>
    </div>
  )
}
