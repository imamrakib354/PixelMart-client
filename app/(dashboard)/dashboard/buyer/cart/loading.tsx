import { cardClass } from "../../_components/dashboard-styles"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

export default function Loading() {
  return (
    <div role="status" aria-label="Loading your cart" className="space-y-5">
      <Skeleton className="h-10 w-48" />
      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_350px]">
        <div className={cn(cardClass, "space-y-4 p-5")}>
          {Array.from({ length: 4 }, (_, index) => (
            <Skeleton key={index} className="h-20 w-full" />
          ))}
        </div>
        <Skeleton className="h-72 w-full rounded-2xl" />
      </div>
    </div>
  )
}
