import { ArrowUpRightIcon, type LucideIcon } from "lucide-react"

import { cardClass } from "./dashboard-styles"
import { cn } from "@/lib/utils"

const tones = {
  teal: "bg-accent text-primary",
  violet: "bg-highlight-surface text-highlight",
  orange: "bg-orange-50 text-orange-600 dark:bg-orange-400/15 dark:text-orange-300",
  green: "bg-success-surface text-success",
  red: "bg-destructive-surface text-destructive",
} as const

export type Stat = {
  label: string
  value: string
  icon: LucideIcon
  tone: keyof typeof tones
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
      {stats.map(
        ({ label, value, icon: Icon, tone, trend, note, highlight }) => (
          <div
            key={label}
            className="flex items-center gap-4 bg-card px-5 py-5"
          >
            <span
              className={cn(
                "inline-flex size-14 shrink-0 items-center justify-center rounded-2xl",
                tones[tone]
              )}
            >
              <Icon aria-hidden="true" className="size-7" />
            </span>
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
        )
      )}
    </dl>
  )
}
