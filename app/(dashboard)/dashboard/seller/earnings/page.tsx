import type { Metadata } from "next"
import { CoinsIcon, PercentIcon, WalletIcon } from "lucide-react"

import { EarningsWorkspace } from "./_components/earnings-workspace"
import { DashboardPageHeader } from "../../_components/dashboard-page-header"
import { StatStrip } from "../../_components/stat-strip"
import { earningsStatements, splitSale } from "../_lib/seller-demo"
import { formatBdt } from "@/lib/format"

export const metadata: Metadata = { title: "Earnings" }

/** Earnings (design with demo data): year totals and monthly statements from verified paid orders. */
export default function SellerEarningsPage() {
  const gross = earningsStatements.reduce((sum, s) => sum + s.grossPaisa, 0)
  const { commission, net } = splitSale(gross)

  return (
    <div className="space-y-5">
      <DashboardPageHeader
        title="Earnings"
        description="Your share of every verified paid order. Payouts are not automatic."
      />

      <StatStrip
        className="xl:grid-cols-3"
        stats={[
          {
            label: "Total gross sales, 2026",
            value: formatBdt(gross),
            icon: CoinsIcon,
            tone: "violet",
          },
          {
            label: "Platform commission (10%)",
            value: formatBdt(commission),
            icon: PercentIcon,
            tone: "orange",
          },
          {
            label: "Estimated net earnings (90%)",
            value: formatBdt(net),
            icon: WalletIcon,
            tone: "green",
            highlight: true,
          },
        ]}
      />

      <EarningsWorkspace />
    </div>
  )
}
