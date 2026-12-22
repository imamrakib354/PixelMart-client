import { cardClass } from "../../../_components/dashboard-styles"
import { monthDates, monthName, today } from "../../../_lib/list-params"
import { formatBdt } from "@/lib/format"
import { cn } from "@/lib/utils"

/** A round number at or above the biggest day, so the four grid lines read well. */
function niceMaximum(paisa: number) {
  const taka = Math.max(paisa / 100, 1000)
  const step = 10 ** Math.floor(Math.log10(taka / 4))
  const factor = [1, 2, 2.5, 5, 10].find((f) => f * step * 4 >= taka) ?? 10
  return factor * step * 4 * 100
}

const axisLabel = (paisa: number) => {
  const taka = paisa / 100
  return taka >= 1000 ? `৳${taka / 1000}k` : `৳${taka}`
}

/** Daily gross sales for the month as bars: hover or focus a bar to read the day's figure. */
export function SalesChart({
  month,
  daily,
}: {
  month: string
  daily: { day: string; grossPaisa: number }[]
}) {
  const days = Number(monthDates(month).to.slice(8))
  const shortMonth = monthName(month, false).slice(0, 3)
  const byDay = new Map(
    daily.map((entry) => [Number(entry.day.slice(8)), entry.grossPaisa])
  )
  // Days that have already happened: all of a past month, up to today for this one.
  const now = today()
  const thisMonth = now.slice(0, 7)
  const passed =
    month < thisMonth ? days : month > thisMonth ? 0 : Number(now.slice(8))

  const total = daily.reduce((sum, entry) => sum + entry.grossPaisa, 0)
  const best = Math.max(0, ...byDay.values())
  const bestDay = [...byDay].find(([, value]) => value === best)?.[0]
  const average = passed ? Math.round(total / passed) : 0
  const maximum = niceMaximum(best)
  const ticks = [1, 0.75, 0.5, 0.25].map((part) => part * maximum)
  const labelledDays = [1, 5, 10, 15, 20, 25, days]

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
            {monthName(month)}
            {month === thisMonth && `, up to ${passed} ${shortMonth}`}
            {total === 0 && " · no sales yet"}
          </p>
        </div>
        {bestDay && (
          <dl className="flex gap-6 text-right">
            <div>
              <dt className="text-sm text-brand-steel">Best day</dt>
              <dd className="font-bold text-brand-midnight">
                {bestDay} {shortMonth} · {formatBdt(best)}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-brand-steel">Daily average</dt>
              <dd className="font-bold text-brand-midnight">
                {formatBdt(average)}
              </dd>
            </div>
          </dl>
        )}
      </div>

      <div className="relative mt-6 pl-14">
        {/* Grid lines and their labels. */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-48">
          {ticks.map((tick) => (
            <div
              key={tick}
              className="absolute inset-x-0 flex items-center gap-3"
              style={{ bottom: `${(tick / maximum) * 100}%` }}
            >
              <span className="w-11 text-right text-xs text-brand-steel tabular-nums">
                {axisLabel(tick)}
              </span>
              <span className="h-px flex-1 border-t border-dashed border-brand-border" />
            </div>
          ))}
        </div>

        <ol
          aria-label={`Gross sales for each day of ${monthName(month)}`}
          className="relative flex h-48 items-end gap-1 sm:gap-1.5"
        >
          {Array.from({ length: days }, (_, index) => {
            const day = index + 1
            const gross = byDay.get(day) ?? 0
            const happened = day <= passed
            return (
              <li
                key={day}
                tabIndex={happened ? 0 : undefined}
                aria-label={
                  happened
                    ? `${day} ${shortMonth}: ${formatBdt(gross)}`
                    : `${day} ${shortMonth}: no data yet`
                }
                className="group relative flex h-full flex-1 items-end rounded-t-md outline-none"
              >
                {gross > 0 ? (
                  <span
                    className={cn(
                      "w-full rounded-t-md transition-colors group-hover:bg-brand-teal group-focus-visible:bg-brand-teal",
                      day === bestDay ? "bg-brand-teal" : "bg-brand-teal/30"
                    )}
                    style={{ height: `${(gross / maximum) * 100}%` }}
                  />
                ) : (
                  <span className="h-1 w-full rounded-full bg-brand-border/70" />
                )}
                {happened && (
                  <span className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 hidden -translate-x-1/2 rounded-lg bg-brand-midnight px-3 py-1.5 text-center text-sm whitespace-nowrap text-white shadow-lg group-hover:block group-focus-visible:block">
                    <span className="block text-xs text-white/70">
                      {day} {shortMonth}
                    </span>
                    <span className="font-bold">{formatBdt(gross)}</span>
                  </span>
                )}
              </li>
            )
          })}
        </ol>

        <div
          aria-hidden="true"
          className="mt-2 flex gap-1 text-xs text-brand-steel sm:gap-1.5"
        >
          {Array.from({ length: days }, (_, index) => (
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
