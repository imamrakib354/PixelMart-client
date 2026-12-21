import type { Metadata } from "next"

import { PaymentFilters } from "./_components/payment-filters"
import { PaymentsWorkspace } from "./_components/payments-workspace"
import { DashboardPageHeader } from "../../_components/dashboard-page-header"

export const metadata: Metadata = { title: "Payment Management" }

/** Payment Management (design with demo data): every SSLCommerz transaction and its validation details. */
export default function AdminPaymentsPage() {
  return (
    <div className="space-y-5">
      <DashboardPageHeader
        title="Payment Management"
        description="Check each transaction and what the gateway confirmed. Sensitive payment data is never shown."
      />
      <PaymentFilters />
      <PaymentsWorkspace />
    </div>
  )
}
