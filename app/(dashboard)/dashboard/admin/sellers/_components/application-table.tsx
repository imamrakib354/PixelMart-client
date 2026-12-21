import { AdminAvatar } from "../../_components/admin-avatar"
import { AdminPagination } from "../../_components/admin-pagination"
import { cardClass, tdClass, thClass } from "../../_components/admin-styles"
import { StatusPill } from "../../_components/status-pill"

// Sample rows for the design only; real applications will be loaded from the API later.
const applications = [
  {
    name: "Nabila Rahman",
    email: "nabila@example.com",
    store: "Form Studio",
    date: "16 Dec 2026",
  },
  {
    name: "Ryan Ahmed",
    email: "ryan@example.com",
    store: "Pixel Forge",
    date: "14 Dec 2026",
  },
  {
    name: "Sadia Karim",
    email: "sadia@example.com",
    store: "Design Harbor",
    date: "13 Dec 2026",
  },
  {
    name: "Tanvir Lee",
    email: "tanvir@example.com",
    store: "UI Depot",
    date: "12 Dec 2026",
  },
  {
    name: "Mahi Hasan",
    email: "mahi@example.com",
    store: "Mint Assets",
    date: "11 Dec 2026",
  },
]

/** Seller applications table. The first row is shown as selected, like the design. */
export function ApplicationTable() {
  return (
    <section
      aria-label="Applications"
      className={`${cardClass} flex flex-col overflow-hidden`}
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] border-collapse">
          <thead className="border-b border-brand-border bg-brand-porcelain/60">
            <tr>
              <th scope="col" className={thClass}>
                Applicant
              </th>
              <th scope="col" className={thClass}>
                Store name
              </th>
              <th scope="col" className={thClass}>
                Status
              </th>
              <th scope="col" className={thClass}>
                Submitted
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border">
            {applications.map((application, index) => (
              <tr
                key={application.email}
                className={index === 0 ? "bg-brand-tint/60" : ""}
              >
                <td className={tdClass}>
                  <div className="flex items-center gap-3">
                    <AdminAvatar name={application.name} />
                    <div>
                      <p className="font-bold">{application.name}</p>
                      <p className="text-brand-steel">{application.email}</p>
                    </div>
                  </div>
                </td>
                <td className={tdClass}>{application.store}</td>
                <td className={tdClass}>
                  <StatusPill tone="amber">Pending</StatusPill>
                </td>
                <td className={`${tdClass} whitespace-nowrap`}>
                  {application.date}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <AdminPagination summary="Showing 11–15 of 28 applications" />
    </section>
  )
}
