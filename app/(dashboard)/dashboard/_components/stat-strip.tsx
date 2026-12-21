import { ArrowUpRightIcon, type LucideIcon } from "lucide-react"

import { cardClass } from "./dashboard-styles"
import { cn } from "@/lib/utils"

const tones = {
  teal: "bg-brand-tint text-brand-teal",
  violet: "bg-violet-50 text-violet-600",
  orange: "bg-orange-50 text-orange-600",
  green: "bg-emerald-50 text-emerald-600",
  red: "bg-red-50 text-red-600",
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
        "grid grid-cols-1 gap-px overflow-hidden bg-brand-border",
        className
      )}
    >
      {stats.map(
        ({ label, value, icon: Icon, tone, trend, note, highlight }) => (
          <div
            key={label}
            className="flex items-center gap-4 bg-white px-5 py-5"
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
              <dt className="text-[15px] text-brand-steel">{label}</dt>
              <dd
                className={cn(
                  "font-display text-[28px] leading-tight font-extrabold tracking-tight tabular-nums",
                  highlight ? "text-brand-teal-hover" : "text-brand-midnight"
                )}
              >
                {value}
              </dd>
              {trend && (
                <p className="mt-0.5 inline-flex items-center gap-1 text-sm font-semibold text-emerald-600">
                  <ArrowUpRightIcon aria-hidden="true" className="size-4" />
                  {trend}
                </p>
              )}
              {note && (
                <p className="mt-0.5 text-sm text-brand-steel">{note}</p>
              )}
            </div>
          </div>
        )
      )}
    </dl>
  )
}
