import type { Metadata } from "next"
import { BoxesIcon, ClockIcon, ShoppingBagIcon, WalletIcon } from "lucide-react"

import { PurchaseFilters } from "./_components/purchase-filters"
import { PurchasesTable } from "./_components/purchases-table"
import { DashboardPageHeader } from "../../_components/dashboard-page-header"
import { LoadError } from "../../_components/load-error"
import { StatStrip } from "../../_components/stat-strip"
import {
  presetDates,
  readParams,
  redirectPastEnd,
  type PageSearchParams,
} from "../../_lib/list-params"
import { getMyOrders } from "@/lib/actions/orders"
import { formatBdt, formatCount } from "@/lib/format"

export const metadata: Metadata = { title: "My Purchases" }

const header = (
  <DashboardPageHeader
    title="My Purchases"
    description="Your orders, downloads and payment receipts in one place."
  />
)

/**
 * The buyer's own orders. The URL decides what is loaded, for example
 * ?search=kit&payment=paid&status=completed&date=30d&page=2
 */
export default async function BuyerPurchasesPage({
  searchParams,
}: {
  searchParams: PageSearchParams
}) {
  const params = await readParams(searchParams)
  const result = await getMyOrders({
    search: params.search,
    payment: params.payment,
    status: params.status,
    page: params.page,
    ...presetDates(params.date),
  })

  if (result.error !== undefined) {
    return (
      <div className="space-y-5">
        {header}
        <PurchaseFilters params={params} />
        <LoadError message={result.error} />
      </div>
    )
  }
  redirectPastEnd("/dashboard/buyer/purchases", params, result.pagination)
  const { stats } = result

  return (
    <div className="space-y-5">
      {header}

      <StatStrip
        className="sm:grid-cols-2 xl:grid-cols-4"
        stats={[
          {
            label: "Orders",
            value: formatCount(stats.orders),
            icon: ShoppingBagIcon,
            tone: "teal",
          },
          {
            label: "Products owned",
            value: formatCount(stats.productsOwned),
            icon: BoxesIcon,
            tone: "violet",
          },
          {
            label: "Total spent",
            value: formatBdt(stats.totalSpentPaisa),
            icon: WalletIcon,
            tone: "green",
          },
          {
            label: "Awaiting payment",
            value: formatCount(stats.awaitingPayment),
            icon: ClockIcon,
            tone: "orange",
            note: "Not verified yet",
          },
        ]}
      />

      <PurchaseFilters params={params} />
      <PurchasesTable
        orders={result.orders}
        pagination={result.pagination}
        hasOrders={stats.orders > 0}
      />
    </div>
  )
}
