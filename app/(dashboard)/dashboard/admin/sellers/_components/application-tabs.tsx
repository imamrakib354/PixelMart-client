import Link from "next/link"

import { cardClass } from "../../../_components/dashboard-styles"
import {
  PixelCheck,
  PixelClock,
  PixelCross,
} from "@/components/icons/pixel-icons"
import type {
  AdminSellersResult,
  ApplicationStatus,
} from "@/lib/types/adminTypes"

const tabs = [
  {
    status: "pending",
    label: "Pending",
    icon: PixelClock,
    iconClass: "pixel-cut text-primary",
    countClass: "bg-card text-foreground",
  },
  {
    status: "approved",
    label: "Approved",
    icon: PixelCheck,
    iconClass: "pixel-cut text-primary",
    countClass: "bg-accent text-foreground",
  },
  {
    status: "rejected",
    label: "Rejected",
    icon: PixelCross,
    iconClass: "pixel-cut text-destructive",
    countClass: "bg-destructive-surface text-destructive-strong",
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
                ? "bg-accent text-foreground"
                : "text-foreground hover:bg-hover"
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
