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
import { StatStrip } from "../../_components/stat-strip"
import { orderCounts } from "../../_lib/demo-orders"
import { formatCount } from "@/lib/format"

export const metadata: Metadata = { title: "Order Management" }

/** Order Management (design with demo data): every order, read only, with its activity and payment. */
export default function AdminOrdersPage() {
  return (
    <div className="space-y-5">
      <DashboardPageHeader
        title="Order Management"
        description="Watch every order and what happened to it. Orders are read only."
      />

      <StatStrip
        className="sm:grid-cols-2 xl:grid-cols-4"
        stats={[
          {
            label: "Total orders",
            value: formatCount(orderCounts.all),
            icon: ShoppingBagIcon,
            tone: "teal",
          },
          {
            label: "Completed",
            value: formatCount(orderCounts.completed),
            icon: CheckCircle2Icon,
            tone: "green",
          },
          {
            label: "Processing",
            value: formatCount(orderCounts.processing),
            icon: LoaderIcon,
            tone: "orange",
            note: "Waiting for payment",
          },
          {
            label: "Cancelled",
            value: formatCount(orderCounts.cancelled),
            icon: BanIcon,
            tone: "red",
          },
        ]}
      />

      <OrderFilters />
      <OrdersTable />
    </div>
  )
}
