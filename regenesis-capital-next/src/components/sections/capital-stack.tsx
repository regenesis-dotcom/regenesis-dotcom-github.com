import { capitalStack } from "@/content/structure"

// A direct-labelled stacked column: each layer is one row whose height is its
// share of the structure, so the bar and its label never separate. Fill steps
// through the validated seniority ramp (--chart-1..4); text stays in ink tokens.
export function CapitalStack() {
  return (
    <figure>
      <div className="mb-4 grid grid-cols-[minmax(4.5rem,8rem)_1fr] gap-x-6 text-[0.7rem] tracking-[0.14em] text-muted-foreground uppercase md:gap-x-10">
        <span>Senior</span>
        <span className="flex justify-between">
          <span>Layer</span>
          <span>Share</span>
        </span>
      </div>
      <ol aria-label="Representative capital structure, senior to junior" className="flex h-[40rem] flex-col gap-[2px] md:h-[36rem]">
        {capitalStack.map((layer, i) => (
          <li
            key={layer.name}
            style={{ flex: `${layer.share} 1 0` }}
            className="group grid grid-cols-[minmax(4.5rem,8rem)_1fr] gap-x-6 md:gap-x-10"
          >
            <span
              aria-hidden="true"
              style={{ background: `var(--chart-${i + 1})` }}
              className="transition-opacity group-first:rounded-t-[4px] group-hover:opacity-80"
            />
            <div className="flex justify-between gap-4 border-t py-3 transition-colors group-hover:bg-muted/40 md:gap-6 md:px-2">
              <div className="flex flex-col gap-1">
                <p className="font-heading text-xl tracking-tight md:text-2xl">{layer.name}</p>
                <p className="text-sm text-muted-foreground">
                  {layer.priority} · {layer.platform}
                </p>
              </div>
              <div className="flex flex-col items-end gap-1 text-right">
                <p className="font-heading text-xl tabular-nums md:text-2xl">{layer.share}%</p>
                {/* Hidden on narrow screens so row text never outgrows its share. */}
                <p className="text-sm text-muted-foreground max-md:hidden">{layer.profile}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-4 grid grid-cols-[minmax(4.5rem,8rem)_1fr] gap-x-6 text-[0.7rem] tracking-[0.14em] text-muted-foreground uppercase md:gap-x-10">
        <span>Junior</span>
        <figcaption className="normal-case tracking-normal">
          Illustrative. Share of a representative structure; risk and expected return rise toward the base.
        </figcaption>
      </div>
    </figure>
  )
}
