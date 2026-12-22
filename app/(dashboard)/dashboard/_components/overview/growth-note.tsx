import { ArrowDownRightIcon, ArrowUpRightIcon } from "lucide-react"

import { mutedClass } from "./overview-styles"
import { cn } from "@/lib/utils"

/**
 * How the chart's period compares with the same number of months before it. Without anything to
 * compare with it says so, because a percentage of zero would mean nothing.
 */
export function GrowthNote({
  now,
  before,
  monthCount,
  onDark = false,
}: {
  now: number
  before: number
  monthCount: number
  /** On the dark revenue panel. */
  onDark?: boolean
}) {
  const muted = onDark ? "text-brand-on-dark-muted" : mutedClass
  if (before === 0) {
    return (
      <span className={cn("text-sm", muted)}>
        Nothing in the {monthCount} months before to compare with
      </span>
    )
  }

  const percent = ((now - before) / before) * 100
  const grew = percent >= 0
  const Icon = grew ? ArrowUpRightIcon : ArrowDownRightIcon
  return (
    <span className="inline-flex flex-wrap items-center gap-x-2 text-sm">
      <span
        className={cn(
          "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-bold",
          onDark
            ? "bg-white/15 text-white"
            : grew
              ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300"
              : "bg-red-50 text-red-700 dark:bg-red-400/15 dark:text-red-300"
        )}
      >
        <Icon aria-hidden="true" className="size-4" />
        {grew ? "+" : "−"}
        {Math.abs(percent).toFixed(1)}%
      </span>
      <span className={muted}>vs the {monthCount} months before</span>
    </span>
  )
}
