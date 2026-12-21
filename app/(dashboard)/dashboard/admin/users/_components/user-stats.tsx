import { BanIcon, UsersIcon } from "lucide-react"

import { cardClass } from "../../../_components/dashboard-styles"
import { formatCount } from "@/lib/format"
import type { AdminUsersResult } from "@/lib/types/adminTypes"

/** Total / active / blocked counts for all users (not only the filtered ones). */
export function UserStats({ stats }: { stats: AdminUsersResult["stats"] }) {
  const items = [
    {
      label: "Total users",
      value: stats.totalUsers,
      icon: UsersIcon,
      tone: "bg-brand-tint text-brand-teal",
    },
    {
      label: "Active",
      value: stats.activeUsers,
      icon: UsersIcon,
      tone: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Blocked",
      value: stats.blockedUsers,
      icon: BanIcon,
      tone: "bg-red-50 text-red-500",
    },
  ]

  return (
    <dl
      className={`${cardClass} grid divide-brand-border sm:grid-cols-3 sm:divide-x`}
    >
      {items.map(({ label, value, icon: Icon, tone }) => (
        <div key={label} className="flex items-center gap-4 px-6 py-5">
          <span
            className={`inline-flex size-14 items-center justify-center rounded-full ${tone}`}
          >
            <Icon aria-hidden="true" className="size-7" />
          </span>
          <div>
            <dt className="text-base text-brand-midnight">{label}</dt>
            <dd className="font-display text-4xl font-extrabold text-brand-midnight">
              {formatCount(value)}
            </dd>
          </div>
        </div>
      ))}
    </dl>
  )
}
