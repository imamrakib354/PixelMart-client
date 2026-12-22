import type { Metadata } from "next"
import {
  CalendarDaysIcon,
  CoinsIcon,
  PackageIcon,
  PercentIcon,
  WalletIcon,
} from "lucide-react"

import { SalesChart } from "./_components/sales-chart"
import { SalesFilters } from "./_components/sales-filters"
import { SalesTable } from "./_components/sales-table"
import { TopProducts } from "./_components/top-products"
import { DashboardPageHeader } from "../../_components/dashboard-page-header"
import { FilterBar } from "../../_components/filter-bar"
import { SelectBox } from "../../_components/filter-fields"
import { LoadError } from "../../_components/load-error"
import { StatStrip, type Stat } from "../../_components/stat-strip"
import {
  monthDates,
  monthName,
  readParams,
  redirectPastEnd,
  today,
  type PageSearchParams,
} from "../../_lib/list-params"
import { getSellerSales } from "@/lib/actions/orders"
import { formatBdt, formatCount } from "@/lib/format"

export const metadata: Metadata = { title: "Sales" }

const description =
  "Order items for your products, counted only after payment is verified."

/** A growth line when sales went up, a plain note when they went down. */
function compare(
  now: number,
  before: number | undefined,
  month: string
): Pick<Stat, "trend" | "note"> {
  if (!before) return {}
  const percent = ((now - before) / before) * 100
  const size = `${Math.abs(percent).toFixed(1)}%`
  return percent >= 0
    ? { trend: `${size} vs ${month}` }
    : { note: `${size} below ${month}` }
}

/**
 * The seller's verified sales for one month. The URL decides what is loaded, for example
 * ?from=2026-12-01&to=2026-12-31&productId=…&search=…&sort=oldest&page=2
 */
export default async function SellerSalesPage({
  searchParams,
}: {
  searchParams: PageSearchParams
}) {
  const params = await readParams(searchParams)
  const month = /^\d{4}-(0[1-9]|1[0-2])/.test(params.from ?? "")
    ? params.from!.slice(0, 7)
    : today().slice(0, 7)

  const result = await getSellerSales({
    search: params.search,
    productId: params.productId,
    sort: params.sort,
    page: params.page,
    ...monthDates(month),
  })

  if (result.error !== undefined) {
    return (
      <div className="space-y-5">
        <DashboardPageHeader title="Sales" description={description} />
        <LoadError message={result.error} />
      </div>
    )
  }
  redirectPastEnd("/dashboard/seller/sales", params, result.pagination)

  const { summary, previous } = result
  // Months with sales, plus this month and the chosen one.
  const months = [...new Set([...result.months, today().slice(0, 7), month])]
    .sort()
    .reverse()
  const before = new Date(`${month}-01T00:00:00Z`)
  before.setUTCMonth(before.getUTCMonth() - 1)
  const lastMonth = monthName(before.toISOString().slice(0, 7), false)

  return (
    <div className="space-y-5">
      <DashboardPageHeader title="Sales" description={description}>
        <FilterBar>
          <SelectBox
            name="month"
            defaultValue={month}
            label="Month"
            icon={CalendarDaysIcon}
            options={months.map((value) => ({
              value,
              label: monthName(value),
            }))}
          />
        </FilterBar>
      </DashboardPageHeader>

      <StatStrip
        className="sm:grid-cols-2 xl:grid-cols-4"
        stats={[
          {
            label: "Items sold",
            value: formatCount(summary.items),
            icon: PackageIcon,
            tone: "teal",
            ...compare(summary.items, previous?.items, lastMonth),
          },
          {
            label: "Gross sales",
            value: formatBdt(summary.grossPaisa),
            icon: CoinsIcon,
            tone: "violet",
            ...compare(summary.grossPaisa, previous?.grossPaisa, lastMonth),
          },
          {
            label: "Commission",
            value: formatBdt(summary.commissionPaisa),
            icon: PercentIcon,
            tone: "orange",
            note: "10% of each sale",
          },
          {
            label: "Net earnings",
            value: formatBdt(summary.earningsPaisa),
            icon: WalletIcon,
            tone: "green",
            highlight: true,
            note: "90% is yours",
          },
        ]}
      />

      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <SalesChart month={month} daily={result.daily} />
        <TopProducts
          products={result.products}
          grossPaisa={summary.grossPaisa}
        />
      </div>

      <SalesFilters params={params} products={result.soldProducts} />
      <SalesTable
        items={result.items}
        totals={result.totals}
        pagination={result.pagination}
      />
    </div>
  )
}
