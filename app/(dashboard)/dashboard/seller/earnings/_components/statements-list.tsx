import Link from "next/link"
import { CalendarCheckIcon } from "lucide-react"

import { cardClass } from "../../../_components/dashboard-styles"
import { FilterBar } from "../../../_components/filter-bar"
import { SelectBox } from "../../../_components/filter-fields"
import { monthDates, monthName } from "../../../_lib/list-params"
import { formatBdt } from "@/lib/format"
import type { SellerEarningsResult } from "@/lib/types/orderTypes"
import { cn } from "@/lib/utils"

/** Month-by-month list. Choosing a month shows its statement on the right. */
export function StatementsList({
  earnings,
}: {
  earnings: SellerEarningsResult
}) {
  const { statements, selected, year, years } = earnings
  const biggest = Math.max(1, ...statements.map((s) => s.grossPaisa))

  return (
    <section
      aria-labelledby="statements-heading"
      className={cn(cardClass, "p-4 sm:p-5 xl:sticky xl:top-24")}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2
          id="statements-heading"
          className="font-display text-xl font-extrabold text-brand-midnight"
        >
          Statements
        </h2>
        <FilterBar>
          <SelectBox
            name="year"
            defaultValue={String(year)}
            label="Year"
            icon={CalendarCheckIcon}
            options={years.map((value) => ({
              value: String(value),
              label: String(value),
            }))}
          />
        </FilterBar>
      </div>

      {statements.length === 0 && (
        <p className="mt-4 text-[15px] text-brand-steel">No statements yet.</p>
      )}
      <ul className="mt-4 grid gap-2 sm:grid-cols-2 xl:grid-cols-1">
        {statements.map((statement) => {
          const active = statement.month === selected
          const { from, to } = monthDates(statement.month)
          return (
            <li key={statement.month}>
              <Link
                href={`/dashboard/seller/earnings?year=${year}&from=${from}&to=${to}`}
                scroll={false}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "block w-full rounded-xl border px-4 py-3 text-left transition-colors outline-none focus-visible:ring-2 focus-visible:ring-brand-teal",
                  active
                    ? "border-brand-teal bg-brand-tint"
                    : "border-transparent hover:bg-brand-porcelain"
                )}
              >
                <span className="flex items-baseline justify-between gap-3">
                  <span className="font-bold text-brand-midnight">
                    {monthName(statement.month, false)}
                  </span>
                  <span className="font-display text-lg font-extrabold text-brand-teal-hover tabular-nums">
                    {formatBdt(statement.earningsPaisa)}
                  </span>
                </span>
                <span className="mt-0.5 flex items-center justify-between gap-3 text-sm text-brand-steel">
                  <span>{statement.items} sold</span>
                  <span>Gross {formatBdt(statement.grossPaisa)}</span>
                </span>
                <span
                  aria-hidden="true"
                  className="mt-2.5 block h-1.5 overflow-hidden rounded-full bg-white/80 ring-1 ring-brand-border/60"
                >
                  <span
                    className="block h-full rounded-full bg-brand-teal"
                    style={{
                      width: `${(statement.grossPaisa / biggest) * 100}%`,
                    }}
                  />
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
