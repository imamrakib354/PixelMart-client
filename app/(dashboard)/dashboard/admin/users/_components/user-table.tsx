import { AdminAvatar } from "../../_components/admin-avatar"
import { AdminPagination } from "../../_components/admin-pagination"
import { cardClass, tdClass, thClass } from "../../_components/admin-styles"
import { StatusPill } from "../../_components/status-pill"

// Sample rows for the design only; real users will be loaded from the API later.
const users = [
  {
    name: "Aisha Rahman",
    email: "aisha@example.com",
    role: "Buyer",
    blocked: false,
    date: "15 Dec 2026",
  },
  {
    name: "Daniel Park",
    email: "daniel@example.com",
    role: "Seller",
    blocked: false,
    date: "10 Dec 2026",
  },
  {
    name: "Mina Chowdhury",
    email: "mina@example.com",
    role: "Buyer",
    blocked: true,
    date: "08 Dec 2026",
  },
  {
    name: "Omar Faruk",
    email: "omar@example.com",
    role: "Seller",
    blocked: false,
    date: "07 Dec 2026",
  },
  {
    name: "Tania Hasan",
    email: "tania@example.com",
    role: "Buyer",
    blocked: false,
    date: "05 Dec 2026",
  },
]

/** Registered users table. The first row is shown as selected, like the design. */
export function UserTable() {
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
            {users.map((user, index) => (
              <tr
                key={user.email}
                className={index === 0 ? "bg-brand-tint/60" : ""}
              >
                <td className={tdClass}>
                  <div className="flex items-center gap-3">
                    <AdminAvatar name={user.name} />
                    <div>
                      <p className="font-bold">{user.name}</p>
                      <p className="text-brand-steel">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className={tdClass}>
                  <StatusPill tone="neutral">{user.role}</StatusPill>
                </td>
                <td className={tdClass}>
                  <StatusPill tone={user.blocked ? "red" : "green"}>
                    {user.blocked ? "Blocked" : "Active"}
                  </StatusPill>
                </td>
                <td className={`${tdClass} whitespace-nowrap`}>{user.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <AdminPagination summary="Showing 11–15 of 128 users" />
    </section>
  )
}
