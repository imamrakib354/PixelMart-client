import type { Metadata } from "next"

import { PaymentFilters } from "./_components/payment-filters"
import { PaymentsWorkspace } from "./_components/payments-workspace"
import { DashboardPageHeader } from "../../_components/dashboard-page-header"
import { LoadError } from "../../_components/load-error"
import {
  presetDates,
  readParams,
  redirectPastEnd,
  type PageSearchParams,
} from "../../_lib/list-params"
import { getAdminPayments } from "@/lib/actions/orders"

export const metadata: Metadata = { title: "Payment Management" }

const header = (
  <DashboardPageHeader
    title="Payment Management"
    description="Check each transaction and what the gateway confirmed. Sensitive payment data is never shown."
  />
)

/**
 * Every transaction, read only. The URL decides what is loaded, for example
 * ?search=PM2026&status=paid&gateway=stripe&date=30d&page=2
 */
export default async function AdminPaymentsPage({
  searchParams,
}: {
  searchParams: PageSearchParams
}) {
  const params = await readParams(searchParams)
  const result = await getAdminPayments({
    search: params.search,
    status: params.status,
    gateway: params.gateway,
    page: params.page,
    ...presetDates(params.date),
  })

  if (result.error !== undefined) {
    return (
      <div className="space-y-5">
        {header}
        <PaymentFilters params={params} />
        <LoadError message={result.error} />
      </div>
    )
  }
  redirectPastEnd("/dashboard/admin/payments", params, result.pagination)

  return (
    <div className="space-y-5">
      {header}
      <PaymentFilters params={params} />
      <PaymentsWorkspace
        payments={result.payments}
        counts={result.counts}
        pagination={result.pagination}
        params={params}
      />
    </div>
  )
}
