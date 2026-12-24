import Link from "next/link"
import { ArrowUpRightIcon, BadgeCheckIcon } from "lucide-react"

import { AnimatedNumber } from "../../../_components/overview/animated-number"
import { GrowthNote } from "../../../_components/overview/growth-note"
import { MoneyChart } from "../../../_components/overview/money-chart"
import { formatBdt } from "@/lib/format"
import type { AdminDashboard } from "@/lib/types/dashboardTypes"

const figureClass =
  "group block rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise"

/** The dark main panel: all-time revenue and orders above the monthly sales chart. */
export function RevenuePanel({
  stats,
  sales,
  monthCount,
}: Pick<AdminDashboard, "stats" | "sales" | "monthCount">) {
  const revenue = sales.monthly.reduce((sum, row) => sum + row.revenuePaisa, 0)
  const orders = sales.monthly.reduce((sum, row) => sum + row.orders, 0)

  return (
    <section
      aria-labelledby="revenue-heading"
      className="h-full rounded-2xl p-5 text-white shadow-[0_24px_48px_-28px_rgb(var(--shadow-ink)/0.8)] sm:p-6"
      style={{ background: "var(--brand-hero-gradient)" }}
    >
      <div className="flex flex-wrap gap-x-10 gap-y-4">
        <Link
          href="/dashboard/admin/payments?status=paid"
          className={figureClass}
        >
          <h2
            id="revenue-heading"
            className="flex items-center gap-1.5 text-[15px] text-brand-on-dark-muted"
          >
            Verified gross revenue
            <BadgeCheckIcon
              aria-hidden="true"
              className="size-4.5 text-brand-turquoise"
            />
          </h2>
          <span className="flex items-center gap-1 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            <AnimatedNumber value={stats.revenuePaisa} money />
            <ArrowUpRightIcon
              aria-hidden="true"
              className="size-5 opacity-50 transition-opacity group-hover:opacity-100"
            />
          </span>
        </Link>
        <Link
          href="/dashboard/admin/orders"
          className={`${figureClass} sm:border-l sm:border-white/15 sm:pl-10`}
        >
          <span className="block text-[15px] text-brand-on-dark-muted">
            Total orders
          </span>
          <span className="flex items-center gap-1 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            <AnimatedNumber value={stats.totalOrders} />
            <ArrowUpRightIcon
              aria-hidden="true"
              className="size-5 opacity-50 transition-opacity group-hover:opacity-100"
            />
          </span>
          <span className="text-sm text-brand-on-dark-muted">
            {stats.paidOrders} paid
          </span>
        </Link>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-white/15 pt-4">
        <p className="font-semibold">
          Last {monthCount} months: {formatBdt(revenue)} from {orders} paid{" "}
          {orders === 1 ? "order" : "orders"}
        </p>
        <GrowthNote
          now={revenue}
          before={sales.previous.revenuePaisa}
          monthCount={monthCount}
          onDark
        />
      </div>
      <div className="mt-3">
        <MoneyChart
          data={sales.monthly.map((row) => ({
            month: row.month,
            paisa: row.revenuePaisa,
            count: row.orders,
          }))}
          moneyLabel="Revenue"
          countLabel="Paid orders"
          onDark
        />
      </div>
    </section>
  )
}
