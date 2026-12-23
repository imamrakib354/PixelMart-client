import { Skeleton } from "@/components/ui/skeleton"

/** Placeholder with the outline of a profile page while it loads. */
export function ProfileSkeleton() {
  return (
    <div role="status" aria-label="Loading profile" className="space-y-5">
      <Skeleton className="h-16 w-80 max-w-full" />
      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[336px_minmax(0,1fr)]">
        <Skeleton className="h-[560px] rounded-3xl" />
        <div className="space-y-5">
          <Skeleton className="h-28 rounded-2xl" />
          <Skeleton className="h-44 rounded-2xl" />
          <Skeleton className="h-52 rounded-2xl" />
        </div>
      </div>
    </div>
  )
}
