import { InfoIcon, ShieldCheckIcon } from "lucide-react"

import { EarningsDonut } from "./earnings-donut"
import { EarningsHistory } from "./earnings-history"
import { cardClass } from "../../../_components/dashboard-styles"
import { monthName } from "../../../_lib/list-params"
import { formatBdt } from "@/lib/format"
import type { Pagination, SaleRow, Statement } from "@/lib/types/orderTypes"
import { cn } from "@/lib/utils"

/** One month: the 90/10 split, the three totals, a payout note and the earnings history. */
export function StatementDetail({
  statement,
  history,
  pagination,
}: {
  statement: Statement
  history: SaleRow[]
  pagination: Pagination
}) {
  const { commissionPaisa: commission, earningsPaisa: net } = statement

  const lines = [
    {
      label: "Gross sales",
      note: `${statement.items} verified paid items`,
      value: formatBdt(statement.grossPaisa),
      className: "text-foreground",
      dot: "bg-foreground",
    },
    {
      label: "Platform commission (10%)",
      note: "Kept by PixelMart",
      value: `−${formatBdt(commission)}`,
      className: "text-muted-foreground",
      dot: "bg-amber-500",
    },
    {
      label: "Estimated net earnings (90%)",
      note: "What you earn from these sales",
      value: formatBdt(net),
      className: "text-accent-foreground",
      dot: "bg-primary",
    },
  ]

  return (
    <section
      aria-labelledby="statement-heading"
      className={cn(cardClass, "@container space-y-5 p-4 sm:p-6")}
    >
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h2
          id="statement-heading"
          className="font-display text-2xl font-extrabold text-foreground"
        >
          {monthName(statement.month)}
        </h2>
        <span className="inline-flex items-center gap-2 rounded-full bg-success-surface px-3.5 py-1.5 text-[15px] font-semibold text-success">
          <ShieldCheckIcon aria-hidden="true" className="size-5" />
          Verified paid orders
        </span>
      </header>

      <div className="grid items-center gap-6 rounded-xl bg-surface/60 p-5 @xl:grid-cols-[auto_1fr]">
        <EarningsDonut netLabel={`Net earnings ${formatBdt(net)}`} />
        <dl className="divide-y divide-border">
          {lines.map((line) => (
            <div
              key={line.label}
              className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
            >
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-2 size-2.5 shrink-0 rounded-full",
                    line.dot
                  )}
                />
                <div>
                  <dt className="font-semibold text-foreground">
                    {line.label}
                  </dt>
                  <p className="text-sm text-muted-foreground">{line.note}</p>
                </div>
              </div>
              <dd
                className={cn(
                  "font-display text-2xl font-extrabold tabular-nums",
                  line.className
                )}
              >
                {line.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-border bg-accent/60 px-4 py-3 text-[15px] text-foreground">
        <InfoIcon
          aria-hidden="true"
          className="mt-0.5 size-5 shrink-0 text-primary"
        />
        <p>
          These are <strong>estimates</strong>. PixelMart does not pay out
          automatically; the admin settles payouts with you outside the
          platform.
        </p>
      </div>

      <EarningsHistory rows={history} pagination={pagination} />
    </section>
  )
}
