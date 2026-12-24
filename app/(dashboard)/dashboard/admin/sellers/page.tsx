import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { DashboardPageTitle } from "../../_components/dashboard-page-title"
import { cardClass } from "../../_components/dashboard-styles"
import { ApplicationTabs } from "./_components/application-tabs"
import { ApplicationWorkspace } from "./_components/application-workspace"
import { getSellerApplications } from "@/lib/actions/admin"
import type { ApplicationStatus } from "@/lib/types/adminTypes"

export const metadata: Metadata = { title: "Seller Applications" }

type SearchParams = Record<string, string | string[] | undefined>

const STATUSES: ApplicationStatus[] = ["pending", "approved", "rejected"]

/** Admin Seller Applications: the URL (?status=&page=) decides the tab and page. */
export default async function AdminSellersPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>
}) {
  const params = await searchParams
  const statusParam = typeof params.status === "string" ? params.status : ""
  const status = STATUSES.includes(statusParam as ApplicationStatus)
    ? (statusParam as ApplicationStatus)
    : "pending"
  const page = typeof params.page === "string" ? params.page : undefined

  const result = await getSellerApplications({ status, page })

  if (result.error !== undefined) {
    return (
      <div className="space-y-5">
        <DashboardPageTitle>Seller Applications</DashboardPageTitle>
        <p className={`${cardClass} p-6 text-destructive`}>{result.error}</p>
      </div>
    )
  }

  // A page past the end (for example after the last application on it was reviewed) goes to the last page.
  const { totalPages } = result.pagination
  if (totalPages > 0 && result.pagination.page > totalPages) {
    redirect(`/dashboard/admin/sellers?status=${status}&page=${totalPages}`)
  }

  return (
    <div className="space-y-5">
      <DashboardPageTitle>Seller Applications</DashboardPageTitle>
      <ApplicationTabs status={status} stats={result.stats} />
      <ApplicationWorkspace
        applications={result.applications}
        pagination={result.pagination}
      />
    </div>
  )
}
