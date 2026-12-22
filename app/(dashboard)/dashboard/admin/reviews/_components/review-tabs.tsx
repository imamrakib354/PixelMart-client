import Link from "next/link"

import { toQueryString } from "@/lib/helpers/query-string"
import type { ListQuery } from "@/lib/types/orderTypes"
import type { ReviewStatus } from "@/lib/types/reviewTypes"
import { cn } from "@/lib/utils"

const tabs: { value: ReviewStatus; label: string }[] = [
  { value: "published", label: "Published" },
  { value: "removed", label: "Removed" },
]

/** Published and Removed, with the number of reviews in each. Each tab is a link. */
export function ReviewTabs({
  params,
  counts,
}: {
  params: ListQuery
  counts: Record<ReviewStatus, number>
}) {
  const active = params.status === "removed" ? "removed" : "published"

  return (
    <nav
      aria-label="Review status"
      className="flex w-fit max-w-full flex-wrap gap-1 rounded-xl border border-brand-border bg-white p-1"
    >
      {tabs.map((tab) => {
        const selected = tab.value === active
        // Keeps the other filters and goes back to page 1.
        const query = toQueryString({
          ...params,
          status: tab.value === "published" ? "" : tab.value,
          page: "",
        })
        return (
          <Link
            key={tab.value}
            href={`/dashboard/admin/reviews${query}`}
            scroll={false}
            aria-current={selected ? "true" : undefined}
            className={cn(
              "inline-flex h-10 items-center gap-2.5 rounded-lg px-4 text-base font-semibold outline-none focus-visible:ring-2 focus-visible:ring-brand-teal",
              selected
                ? "bg-brand-teal text-white"
                : "text-brand-midnight hover:bg-brand-porcelain"
            )}
          >
            {tab.label}
            <span
              className={cn(
                "rounded-full px-2 py-0.5 text-sm tabular-nums",
                selected ? "bg-white/20" : "bg-brand-tint"
              )}
            >
              {counts[tab.value]}
            </span>
          </Link>
        )
      })}
    </nav>
  )
}
