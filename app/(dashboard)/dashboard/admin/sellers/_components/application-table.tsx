import { ApplicationStatusPill } from "./application-status-pill"
import { AdminAvatar } from "../../_components/admin-avatar"
import { TablePagination } from "../../../_components/table-pagination"
import {
  cardClass,
  tdClass,
  thClass,
} from "../../../_components/dashboard-styles"
import { formatDate } from "@/lib/format"
import type { AdminSellerApplication, Pagination } from "@/lib/types/adminTypes"

/** Seller applications table. Clicking a row shows it in the review panel. */
export function ApplicationTable({
  applications,
  pagination,
  selectedId,
  onSelect,
}: {
  applications: AdminSellerApplication[]
  pagination: Pagination
  selectedId: string | null
  onSelect: (id: string) => void
}) {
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
            {applications.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className={`${tdClass} py-10 text-center text-brand-steel`}
                >
                  No applications here yet.
                </td>
              </tr>
            )}
            {applications.map((application) => (
              <tr
                key={application.id}
                onClick={() => onSelect(application.id)}
                className={`cursor-pointer ${
                  application.id === selectedId
                    ? "bg-brand-tint/60"
                    : "hover:bg-brand-porcelain/60"
                }`}
              >
                <td className={tdClass}>
                  <button
                    type="button"
                    aria-pressed={application.id === selectedId}
                    onClick={() => onSelect(application.id)}
                    className="flex items-center gap-3 text-left"
                  >
                    <AdminAvatar
                      name={application.applicantName}
                      image={application.applicantImage}
                    />
                    <span>
                      <span className="block font-bold">
                        {application.applicantName}
                      </span>
                      <span className="block text-brand-steel">
                        {application.applicantEmail}
                      </span>
                    </span>
                  </button>
                </td>
                <td className={tdClass}>{application.storeName}</td>
                <td className={tdClass}>
                  <ApplicationStatusPill status={application.status} />
                </td>
                <td className={`${tdClass} whitespace-nowrap`}>
                  {formatDate(application.createdAt)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <TablePagination pagination={pagination} label="applications" />
    </section>
  )
}
