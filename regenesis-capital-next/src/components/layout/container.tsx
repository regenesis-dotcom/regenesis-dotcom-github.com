import { cn } from "@/lib/utils"

// The 1280px measure and gutters from the landing page frame.
export function Container({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-[1280px] px-4 md:px-8 lg:px-14", className)} {...props} />
}
