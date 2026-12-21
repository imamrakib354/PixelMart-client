import type { Metadata } from "next"
import { BoxesIcon, ClockIcon, ShoppingBagIcon, WalletIcon } from "lucide-react"

import { PurchaseFilters } from "./_components/purchase-filters"
import { PurchasesTable } from "./_components/purchases-table"
import { DashboardPageHeader } from "../../_components/dashboard-page-header"
import { StatStrip } from "../../_components/stat-strip"
import { buyerSummary } from "../../_lib/demo-orders"
import { formatBdt, formatCount } from "@/lib/format"

export const metadata: Metadata = { title: "My Purchases" }

/** My Purchases (design with demo data): the buyer's orders with products, downloads and transaction details. */
export default function BuyerPurchasesPage() {
  return (
    <div className="space-y-5">
      <DashboardPageHeader
        title="My Purchases"
        description="Your orders, downloads and payment receipts in one place."
      />

      <StatStrip
        className="sm:grid-cols-2 xl:grid-cols-4"
        stats={[
          {
            label: "Orders",
            value: formatCount(buyerSummary.orders),
            icon: ShoppingBagIcon,
            tone: "teal",
          },
          {
            label: "Products owned",
            value: formatCount(buyerSummary.productsOwned),
            icon: BoxesIcon,
            tone: "violet",
          },
          {
            label: "Total spent",
            value: formatBdt(buyerSummary.totalSpentPaisa),
            icon: WalletIcon,
            tone: "green",
          },
          {
            label: "Awaiting payment",
            value: formatCount(buyerSummary.awaitingPayment),
            icon: ClockIcon,
            tone: "orange",
            note: "Verified by SSLCommerz",
          },
        ]}
      />

      <PurchaseFilters />
      <PurchasesTable />
    </div>
  )
}
