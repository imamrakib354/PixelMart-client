import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { DashboardPageTitle } from "../../_components/dashboard-page-title"
import { cardClass } from "../../_components/dashboard-styles"
import { UserFilters } from "./_components/user-filters"
import { UserStats } from "./_components/user-stats"
import { UserWorkspace } from "./_components/user-workspace"
import { getAllUsers } from "@/lib/actions/admin"

export const metadata: Metadata = { title: "User Management" }

type SearchParams = Record<string, string | string[] | undefined>

/** Admin User Management: the URL (?search=&role=&status=&page=) decides what is loaded. */
export default async function AdminUsersPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>
}) {
  const params = await searchParams
  const value = (name: string) =>
    typeof params[name] === "string" ? params[name] : undefined

  const query = {
    search: value("search"),
    role: value("role"),
    status: value("status"),
    page: value("page"),
  }
  const result = await getAllUsers(query)

  if (result.error !== undefined) {
    return (
      <div className="space-y-5">
        <DashboardPageTitle>User Management</DashboardPageTitle>
        <p className={`${cardClass} p-6 text-destructive`}>{result.error}</p>
      </div>
    )
  }

  // A page past the end (for example after the last user on it changed) goes to the last page.
  const { page, totalPages } = result.pagination
  if (totalPages > 0 && page > totalPages) {
    const url = new URLSearchParams()
    for (const [name, val] of Object.entries(query)) if (val) url.set(name, val)
    url.set("page", String(totalPages))
    redirect(`/dashboard/admin/users?${url.toString()}`)
  }

  return (
    <div className="space-y-5">
      <DashboardPageTitle>User Management</DashboardPageTitle>
      <UserStats stats={result.stats} />
      <UserFilters />
      <UserWorkspace users={result.users} pagination={result.pagination} />
    </div>
  )
}
