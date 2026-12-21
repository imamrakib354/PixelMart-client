import { CalendarCheckIcon } from "lucide-react"

import { cardClass } from "../../../_components/dashboard-styles"
import { SelectBox } from "../../../_components/filter-fields"
import {
  earningsStatements,
  splitSale,
  type EarningsStatement,
} from "../../_lib/seller-demo"
import { formatBdt } from "@/lib/format"
import { cn } from "@/lib/utils"

/** Month-by-month list. Choosing a month shows its statement on the right. */
export function StatementsList({
  selectedKey,
  onSelect,
}: {
  selectedKey: string
  onSelect: (statement: EarningsStatement) => void
}) {
  const biggest = Math.max(...earningsStatements.map((s) => s.grossPaisa))

  return (
    <section
      aria-labelledby="statements-heading"
      className={cn(cardClass, "p-4 sm:p-5 xl:sticky xl:top-24")}
    >
      <div className="flex items-center justify-between gap-3">
        <h2
          id="statements-heading"
          className="font-display text-xl font-extrabold text-brand-midnight"
        >
          Statements
        </h2>
        <SelectBox
          label="Year"
          icon={CalendarCheckIcon}
          options={[
            { value: "2026", label: "2026" },
            { value: "2025", label: "2025" },
          ]}
        />
      </div>

      <ul className="mt-4 grid gap-2 sm:grid-cols-2 xl:grid-cols-1">
        {earningsStatements.map((statement) => {
          const active = statement.key === selectedKey
          const { net } = splitSale(statement.grossPaisa)
          return (
            <li key={statement.key}>
              <button
                type="button"
                aria-pressed={active}
                onClick={() => onSelect(statement)}
                className={cn(
                  "block w-full rounded-xl border px-4 py-3 text-left transition-colors outline-none focus-visible:ring-2 focus-visible:ring-brand-teal",
                  active
                    ? "border-brand-teal bg-brand-tint"
                    : "border-transparent hover:bg-brand-porcelain"
                )}
              >
                <span className="flex items-baseline justify-between gap-3">
                  <span className="font-bold text-brand-midnight">
                    {statement.month}
                  </span>
                  <span className="font-display text-lg font-extrabold text-brand-teal-hover tabular-nums">
                    {formatBdt(net)}
                  </span>
                </span>
                <span className="mt-0.5 flex items-center justify-between gap-3 text-sm text-brand-steel">
                  <span>{statement.orders} orders</span>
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
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
