"use client"

import { useState } from "react"

import { UserDetailsPanel } from "./user-details-panel"
import { UserTable } from "./user-table"
import type { AdminUser, Pagination } from "@/lib/types/adminTypes"

/** Users table and details panel. Only the selected user's id is kept in state. */
export function UserWorkspace({
  users,
  pagination,
}: {
  users: AdminUser[]
  pagination: Pagination
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  // Falls back to the first row when nothing is selected or the selected user left this page.
  const selectedUser =
    users.find((user) => user.id === selectedId) ?? users[0] ?? null

  return (
    <div className="grid grid-cols-1 items-stretch gap-5 xl:grid-cols-[1fr_380px]">
      <UserTable
        users={users}
        pagination={pagination}
        selectedId={selectedUser?.id ?? null}
        onSelect={setSelectedId}
      />
      <UserDetailsPanel key={selectedUser?.id} user={selectedUser} />
    </div>
  )
}
