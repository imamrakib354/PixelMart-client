import type { Metadata } from "next"

import { AdminPageTitle } from "../_components/admin-page-title"
import { ApplicationReviewPanel } from "./_components/application-review-panel"
import { ApplicationTable } from "./_components/application-table"
import { ApplicationTabs } from "./_components/application-tabs"

export const metadata: Metadata = { title: "Seller Applications" }

/** Admin Seller Applications page: design only (sample rows, no data or actions yet). */
export default function AdminSellersPage() {
  return (
    <div className="space-y-5">
      <AdminPageTitle>Seller Applications</AdminPageTitle>
      <ApplicationTabs />
      <div className="grid items-stretch gap-5 xl:grid-cols-[1fr_420px]">
        <ApplicationTable />
        <ApplicationReviewPanel />
      </div>
    </div>
  )
}
