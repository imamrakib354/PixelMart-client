import Link from "next/link"
import { CheckCircle2Icon, ClockIcon, XCircleIcon } from "lucide-react"

import { cardClass } from "../../../_components/dashboard-styles"
import type {
  AdminSellersResult,
  ApplicationStatus,
} from "@/lib/types/adminTypes"

const tabs = [
  {
    status: "pending",
    label: "Pending",
    icon: ClockIcon,
    iconClass: "text-brand-teal",
    countClass: "bg-white text-brand-midnight",
  },
  {
    status: "approved",
    label: "Approved",
    icon: CheckCircle2Icon,
    iconClass: "text-brand-teal",
    countClass: "bg-brand-tint text-brand-midnight",
  },
  {
    status: "rejected",
    label: "Rejected",
    icon: XCircleIcon,
    iconClass: "text-red-500",
    countClass: "bg-red-50 text-red-600",
  },
] as const

/** Pending / Approved / Rejected tabs. The active tab comes from the URL; a click starts at page 1. */
export function ApplicationTabs({
  status,
  stats,
}: {
  status: ApplicationStatus
  stats: AdminSellersResult["stats"]
}) {
  return (
    <nav
      aria-label="Application status"
      className={`${cardClass} grid gap-2 p-2 sm:grid-cols-3`}
    >
      {tabs.map((tab) => {
        const Icon = tab.icon
        const active = tab.status === status
        return (
          <Link
            key={tab.status}
            href={`/dashboard/admin/sellers?status=${tab.status}`}
            aria-current={active ? "page" : undefined}
            className={`inline-flex h-14 items-center justify-center gap-3 rounded-xl px-5 text-lg font-bold transition-colors ${
              active
                ? "bg-brand-tint text-brand-midnight"
                : "text-brand-midnight hover:bg-brand-porcelain"
            }`}
          >
            <Icon aria-hidden="true" className={`size-6 ${tab.iconClass}`} />
            {tab.label}
            <span
              className={`rounded-full px-3 py-0.5 text-base ${tab.countClass}`}
            >
              {stats[tab.status]}
            </span>
          </Link>
        )
      })}
    </nav>
  )
}
