import type { Metadata } from "next"

import { AdminPageTitle } from "../_components/admin-page-title"
import { UserDetailsPanel } from "./_components/user-details-panel"
import { UserFilters } from "./_components/user-filters"
import { UserStats } from "./_components/user-stats"
import { UserTable } from "./_components/user-table"

export const metadata: Metadata = { title: "User Management" }

/** Admin User Management page: design only (sample rows, no data or actions yet). */
export default function AdminUsersPage() {
  return (
    <div className="space-y-5">
      <AdminPageTitle>User Management</AdminPageTitle>
      <UserStats />
      <UserFilters />
      <div className="grid items-stretch gap-5 xl:grid-cols-[1fr_380px]">
        <UserTable />
        <UserDetailsPanel />
      </div>
    </div>
  )
}
