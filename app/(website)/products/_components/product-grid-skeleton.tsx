import { Skeleton } from "@/components/ui/skeleton"

const block = "bg-brand-border/50"

/** Loading placeholder shown while a new page of products is fetched. */
export function ProductGridSkeleton() {
  return (
    <div role="status" aria-label="Loading products" className="space-y-5">
      <Skeleton className={`h-6 w-40 ${block}`} />
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {Array.from({ length: 9 }, (_, index) => (
          <li
            key={index}
            className="rounded-2xl border border-brand-border bg-white p-2.5"
          >
            <Skeleton className={`aspect-[4/3] w-full rounded-xl ${block}`} />
            <div className="space-y-3 px-2 pt-4 pb-2">
              <div className="flex justify-between">
                <Skeleton className={`h-4 w-24 ${block}`} />
                <Skeleton className={`h-4 w-16 ${block}`} />
              </div>
              <Skeleton className={`h-6 w-3/4 ${block}`} />
              <div className="flex items-center gap-2.5">
                <Skeleton className={`size-[30px] rounded-full ${block}`} />
                <Skeleton className={`h-4 w-28 ${block}`} />
              </div>
              <div className="flex items-center justify-between border-t border-brand-border/70 pt-4">
                <Skeleton className={`h-7 w-24 ${block}`} />
                <Skeleton className={`h-11 w-32 rounded-xl ${block}`} />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
