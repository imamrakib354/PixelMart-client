import { cardClass } from "../../../_components/dashboard-styles"
import { dailyGross } from "../../_lib/seller-demo"
import { formatBdt } from "@/lib/format"
import { cn } from "@/lib/utils"

const DAYS_IN_MONTH = 31
const Y_MAX = 4000
const ticks = [4000, 3000, 2000, 1000]
const labelledDays = [1, 5, 10, 15, 20, 25, 31]

/** Daily gross sales for the month as bars: hover or focus a bar to read the day's figure. */
export function SalesChart() {
  const total = dailyGross.reduce((sum, value) => sum + value, 0)
  const best = Math.max(...dailyGross)
  const bestDay = dailyGross.indexOf(best) + 1
  const average = Math.round(total / dailyGross.length)

  return (
    <section
      aria-labelledby="daily-sales-heading"
      className={cn(cardClass, "p-5 sm:p-6")}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2
            id="daily-sales-heading"
            className="font-display text-xl font-extrabold text-brand-midnight"
          >
            Daily gross sales
          </h2>
          <p className="text-[15px] text-brand-steel">
            December 2026, up to 21 Dec
          </p>
        </div>
        <dl className="flex gap-6 text-right">
          <div>
            <dt className="text-sm text-brand-steel">Best day</dt>
            <dd className="font-bold text-brand-midnight">
              {bestDay} Dec · {formatBdt(best * 100)}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-brand-steel">Daily average</dt>
            <dd className="font-bold text-brand-midnight">
              {formatBdt(average * 100)}
            </dd>
          </div>
        </dl>
      </div>

      <div className="relative mt-6 pl-14">
        {/* Grid lines and their labels. */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-48">
          {ticks.map((tick) => (
            <div
              key={tick}
              className="absolute inset-x-0 flex items-center gap-3"
              style={{ bottom: `${(tick / Y_MAX) * 100}%` }}
            >
              <span className="w-11 text-right text-xs text-brand-steel tabular-nums">
                ৳{tick / 1000}k
              </span>
              <span className="h-px flex-1 border-t border-dashed border-brand-border" />
            </div>
          ))}
        </div>

        <ol
          aria-label="Gross sales for each day of December 2026"
          className="relative flex h-48 items-end gap-1 sm:gap-1.5"
        >
          {Array.from({ length: DAYS_IN_MONTH }, (_, index) => {
            const day = index + 1
            const gross = dailyGross[index]
            const hasSales = gross !== undefined
            return (
              <li
                key={day}
                tabIndex={hasSales ? 0 : undefined}
                aria-label={
                  hasSales
                    ? `${day} Dec: ${formatBdt(gross * 100)}`
                    : `${day} Dec: no data yet`
                }
                className="group relative flex h-full flex-1 items-end rounded-t-md outline-none"
              >
                {hasSales ? (
                  <>
                    <span
                      className={cn(
                        "w-full rounded-t-md transition-colors group-hover:bg-brand-teal group-focus-visible:bg-brand-teal",
                        day === bestDay ? "bg-brand-teal" : "bg-brand-teal/30"
                      )}
                      style={{ height: `${(gross / Y_MAX) * 100}%` }}
                    />
                    <span className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 hidden -translate-x-1/2 rounded-lg bg-brand-midnight px-3 py-1.5 text-center text-sm whitespace-nowrap text-white shadow-lg group-hover:block group-focus-visible:block">
                      <span className="block text-xs text-white/70">
                        {day} Dec
                      </span>
                      <span className="font-bold">
                        {formatBdt(gross * 100)}
                      </span>
                    </span>
                  </>
                ) : (
                  <span className="h-1 w-full rounded-full bg-brand-border/70" />
                )}
              </li>
            )
          })}
        </ol>

        <div
          aria-hidden="true"
          className="mt-2 flex gap-1 text-xs text-brand-steel sm:gap-1.5"
        >
          {Array.from({ length: DAYS_IN_MONTH }, (_, index) => (
            <span key={index} className="relative flex-1">
              {labelledDays.includes(index + 1) && (
                <span className="absolute left-1/2 -translate-x-1/2">
                  {index + 1}
                </span>
              )}
            </span>
          ))}
        </div>
        <div className="h-5" aria-hidden="true" />
      </div>
    </section>
  )
}
