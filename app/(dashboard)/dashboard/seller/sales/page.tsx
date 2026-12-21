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
import { SelectBox } from "../../_components/filter-fields"
import { DashboardPageHeader } from "../../_components/dashboard-page-header"
import { StatStrip } from "../../_components/stat-strip"
import { salesSummary } from "../_lib/seller-demo"
import { formatBdt, formatCount } from "@/lib/format"

export const metadata: Metadata = { title: "Sales" }

/** Sales (design with demo data): month figures, a daily chart, top products and paid order items. */
export default function SellerSalesPage() {
  return (
    <div className="space-y-5">
      <DashboardPageHeader
        title="Sales"
        description="Order items for your products, counted only after payment is verified."
      >
        <SelectBox
          label="Month"
          icon={CalendarDaysIcon}
          options={[
            { value: "2026-12", label: "December 2026" },
            { value: "2026-11", label: "November 2026" },
            { value: "2026-10", label: "October 2026" },
          ]}
        />
      </DashboardPageHeader>

      <StatStrip
        className="sm:grid-cols-2 xl:grid-cols-4"
        stats={[
          {
            label: "Items sold",
            value: formatCount(salesSummary.itemsSold),
            icon: PackageIcon,
            tone: "teal",
            trend: "9.1% vs November",
          },
          {
            label: "Gross sales",
            value: formatBdt(salesSummary.grossPaisa),
            icon: CoinsIcon,
            tone: "violet",
            trend: "10.6% vs November",
          },
          {
            label: "Commission",
            value: formatBdt(salesSummary.commission),
            icon: PercentIcon,
            tone: "orange",
            note: "10% of gross sales",
          },
          {
            label: "Net earnings",
            value: formatBdt(salesSummary.net),
            icon: WalletIcon,
            tone: "green",
            highlight: true,
            note: "90% is yours",
          },
        ]}
      />

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <SalesChart />
        <TopProducts />
      </div>

      <SalesFilters />
      <SalesTable />
    </div>
  )
}
