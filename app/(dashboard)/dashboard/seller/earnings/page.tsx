import type { Metadata } from "next"
import { CoinsIcon, PercentIcon, WalletIcon } from "lucide-react"

import { EarningsWorkspace } from "./_components/earnings-workspace"
import { DashboardPageHeader } from "../../_components/dashboard-page-header"
import { LoadError } from "../../_components/load-error"
import { StatStrip } from "../../_components/stat-strip"
import {
  readParams,
  redirectPastEnd,
  type PageSearchParams,
} from "../../_lib/list-params"
import { getSellerEarnings } from "@/lib/actions/orders"
import { formatBdt } from "@/lib/format"

export const metadata: Metadata = { title: "Earnings" }

const header = (
  <DashboardPageHeader
    title="Earnings"
    description="Your share of every verified paid order. Payouts are not automatic."
  />
)

/**
 * The seller's earnings: year totals, monthly statements and one month's history. The URL decides
 * what is loaded, for example ?year=2026&from=2026-11-01&to=2026-11-30&page=2
 */
export default async function SellerEarningsPage({
  searchParams,
}: {
  searchParams: PageSearchParams
}) {
  const params = await readParams(searchParams)
  const result = await getSellerEarnings({
    year: params.year,
    from: params.from,
    to: params.to,
    page: params.page,
  })

  if (result.error !== undefined) {
    return (
      <div className="space-y-5">
        {header}
        <LoadError message={result.error} />
      </div>
    )
  }
  redirectPastEnd("/dashboard/seller/earnings", params, result.pagination)
  const { totals, allTime, year } = result

  return (
    <div className="space-y-5">
      {header}

      <StatStrip
        className="xl:grid-cols-3"
        stats={[
          {
            label: `Total gross sales, ${year}`,
            value: formatBdt(totals.grossPaisa),
            icon: CoinsIcon,
            tone: "violet",
            note: `All time ${formatBdt(allTime.grossPaisa)}`,
          },
          {
            label: "Platform commission (10%)",
            value: formatBdt(totals.commissionPaisa),
            icon: PercentIcon,
            tone: "orange",
            note: `All time ${formatBdt(allTime.commissionPaisa)}`,
          },
          {
            label: "Estimated net earnings (90%)",
            value: formatBdt(totals.earningsPaisa),
            icon: WalletIcon,
            tone: "green",
            highlight: true,
            note: `All time ${formatBdt(allTime.earningsPaisa)}`,
          },
        ]}
      />

      <EarningsWorkspace earnings={result} />
    </div>
  )
}
