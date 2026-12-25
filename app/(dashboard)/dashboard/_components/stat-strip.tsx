import { ArrowUpRightIcon } from "lucide-react"

import { cardClass, iconClass } from "./dashboard-styles"
import type { PixelIcon } from "@/components/icons/pixel-icon"
import { cn } from "@/lib/utils"

export type Stat = {
  label: string
  value: string
  icon: PixelIcon
  /** Small growth note, e.g. "10.6% vs November". */
  trend?: string
  /** Plain note instead of a trend, e.g. "10% of gross sales". */
  note?: string
  /** Makes the value teal, for the seller's own money. */
  highlight?: boolean
}

/** A row of figures in one card. The 1 px gaps draw the dividers, so wrapping rows stay tidy. */
export function StatStrip({
  stats,
  className,
}: {
  stats: Stat[]
  /** Column counts for wider screens, e.g. "sm:grid-cols-2 xl:grid-cols-4". */
  className?: string
}) {
  return (
    <dl
      className={cn(
        cardClass,
        "grid grid-cols-1 gap-px overflow-hidden bg-border",
        className
      )}
    >
      {stats.map(({ label, value, icon: Icon, trend, note, highlight }) => (
        <div key={label} className="flex items-center gap-4 bg-card px-5 py-5">
          <Icon
            aria-hidden="true"
            className={cn("size-11 shrink-0", iconClass)}
          />
          <div className="min-w-0 flex-1">
            <dt className="text-[15px] text-muted-foreground">{label}</dt>
            <dd
              className={cn(
                "font-display text-[28px] leading-tight font-extrabold tracking-tight tabular-nums",
                highlight ? "text-accent-foreground" : "text-foreground"
              )}
            >
              {value}
            </dd>
            {trend && (
              <p className="mt-0.5 inline-flex items-center gap-1 text-sm font-semibold text-success">
                <ArrowUpRightIcon aria-hidden="true" className="size-4" />
                {trend}
              </p>
            )}
            {note && (
              <p className="mt-0.5 text-sm text-muted-foreground">{note}</p>
            )}
          </div>
        </div>
      ))}
    </dl>
  )
}
