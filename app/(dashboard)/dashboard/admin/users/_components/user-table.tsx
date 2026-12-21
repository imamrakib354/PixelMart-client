import { AdminAvatar } from "../../_components/admin-avatar"
import { TablePagination } from "../../../_components/table-pagination"
import {
  cardClass,
  tdClass,
  thClass,
} from "../../../_components/dashboard-styles"
import { StatusPill } from "../../../_components/status-pill"
import { formatDate } from "@/lib/format"
import type { AdminUser, Pagination } from "@/lib/types/adminTypes"

const roleLabels = { buyer: "Buyer", seller: "Seller", admin: "Admin" }

/** Registered users table. Clicking a row shows that user in the details panel. */
export function UserTable({
  users,
  pagination,
  selectedId,
  onSelect,
}: {
  users: AdminUser[]
  pagination: Pagination
  selectedId: string | null
  onSelect: (id: string) => void
}) {
  return (
    <section
      aria-label="Users"
      className={`${cardClass} flex flex-col overflow-hidden`}
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse">
          <thead className="border-b border-brand-border bg-brand-porcelain/60">
            <tr>
              <th scope="col" className={thClass}>
                User
              </th>
              <th scope="col" className={thClass}>
                Role
              </th>
              <th scope="col" className={thClass}>
                Status
              </th>
              <th scope="col" className={thClass}>
                Registered
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border">
            {users.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className={`${tdClass} py-10 text-center text-brand-steel`}
                >
                  No users match these filters.
                </td>
              </tr>
            )}
            {users.map((user) => (
              <tr
                key={user.id}
                onClick={() => onSelect(user.id)}
                className={`cursor-pointer ${
                  user.id === selectedId
                    ? "bg-brand-tint/60"
                    : "hover:bg-brand-porcelain/60"
                }`}
              >
                <td className={tdClass}>
                  <button
                    type="button"
                    aria-pressed={user.id === selectedId}
                    onClick={() => onSelect(user.id)}
                    className="flex items-center gap-3 text-left"
                  >
                    <AdminAvatar name={user.name} image={user.image} />
                    <span>
                      <span className="block font-bold">{user.name}</span>
                      <span className="block text-brand-steel">
                        {user.email}
                      </span>
                    </span>
                  </button>
                </td>
                <td className={tdClass}>
                  <StatusPill tone="neutral">
                    {roleLabels[user.role]}
                  </StatusPill>
                </td>
                <td className={tdClass}>
                  <StatusPill tone={user.banned ? "red" : "green"}>
                    {user.banned ? "Blocked" : "Active"}
                  </StatusPill>
                </td>
                <td className={`${tdClass} whitespace-nowrap`}>
                  {formatDate(user.createdAt)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <TablePagination pagination={pagination} label="users" />
    </section>
  )
}
