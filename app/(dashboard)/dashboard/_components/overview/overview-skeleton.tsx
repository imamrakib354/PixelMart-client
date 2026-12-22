import { panelClass } from "./overview-styles"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

/** Placeholder with the outline of an overview page while its figures load. */
export function OverviewSkeleton() {
  return (
    <div role="status" aria-label="Loading dashboard" className="space-y-5">
      <div className="flex flex-wrap justify-between gap-4">
        <Skeleton className="h-11 w-72 max-w-full" />
        <Skeleton className="h-11 w-44 rounded-xl" />
      </div>
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)]">
        <Skeleton className="h-[440px] rounded-2xl" />
        <Skeleton className="h-[440px] rounded-2xl" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className={cn(panelClass, "flex gap-4 p-5")}>
            <Skeleton className="size-12 rounded-xl" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-8 w-20" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
