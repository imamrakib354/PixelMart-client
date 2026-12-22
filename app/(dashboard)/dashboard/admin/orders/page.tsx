import type { Metadata } from "next"
import {
  BanIcon,
  CheckCircle2Icon,
  LoaderIcon,
  ShoppingBagIcon,
} from "lucide-react"

import { OrderFilters } from "./_components/order-filters"
import { OrdersTable } from "./_components/orders-table"
import { DashboardPageHeader } from "../../_components/dashboard-page-header"
import { LoadError } from "../../_components/load-error"
import { StatStrip } from "../../_components/stat-strip"
import {
  presetDates,
  readParams,
  redirectPastEnd,
  type PageSearchParams,
} from "../../_lib/list-params"
import { getAdminOrders } from "@/lib/actions/orders"
import { formatCount } from "@/lib/format"

export const metadata: Metadata = { title: "Order Management" }

const header = (
  <DashboardPageHeader
    title="Order Management"
    description="Watch every order and what happened to it. Orders are read only."
  />
)

/**
 * Every order, read only. The URL decides what is loaded, for example
 * ?search=buyer@example.com&status=completed&date=30d&sort=total&page=2
 */
export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: PageSearchParams
}) {
  const params = await readParams(searchParams)
  const result = await getAdminOrders({
    search: params.search,
    status: params.status,
    sort: params.sort,
    page: params.page,
    ...presetDates(params.date),
  })

  if (result.error !== undefined) {
    return (
      <div className="space-y-5">
        {header}
        <OrderFilters params={params} />
        <LoadError message={result.error} />
      </div>
    )
  }
  redirectPastEnd("/dashboard/admin/orders", params, result.pagination)
  const { stats } = result

  return (
    <div className="space-y-5">
      {header}

      <StatStrip
        className="sm:grid-cols-2 xl:grid-cols-4"
        stats={[
          {
            label: "Total orders",
            value: formatCount(stats.total),
            icon: ShoppingBagIcon,
            tone: "teal",
            note: stats.review
              ? `${formatCount(stats.review)} need review`
              : undefined,
          },
          {
            label: "Completed",
            value: formatCount(stats.completed),
            icon: CheckCircle2Icon,
            tone: "green",
          },
          {
            label: "Processing",
            value: formatCount(stats.processing),
            icon: LoaderIcon,
            tone: "orange",
            note: "Waiting for payment",
          },
          {
            label: "Failed or cancelled",
            value: formatCount(stats.cancelled),
            icon: BanIcon,
            tone: "red",
          },
        ]}
      />

      <OrderFilters params={params} />
      <OrdersTable
        orders={result.orders}
        pagination={result.pagination}
        hasOrders={stats.total > 0}
      />
    </div>
  )
}
