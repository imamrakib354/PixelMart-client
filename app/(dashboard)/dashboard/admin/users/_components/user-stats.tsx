import { cardClass, iconClass } from "../../../_components/dashboard-styles"
import {
  PixelBan,
  PixelCheck,
  PixelUsers,
} from "@/components/icons/pixel-icons"
import { formatCount } from "@/lib/format"
import type { AdminUsersResult } from "@/lib/types/adminTypes"

/** Total / active / blocked counts for all users (not only the filtered ones). */
export function UserStats({ stats }: { stats: AdminUsersResult["stats"] }) {
  const items = [
    {
      label: "Total users",
      value: stats.totalUsers,
      icon: PixelUsers,
    },
    {
      label: "Active",
      value: stats.activeUsers,
      icon: PixelCheck,
    },
    {
      label: "Blocked",
      value: stats.blockedUsers,
      icon: PixelBan,
    },
  ]

  return (
    <dl
      className={`${cardClass} grid divide-border sm:grid-cols-3 sm:divide-x`}
    >
      {items.map(({ label, value, icon: Icon }) => (
        <div key={label} className="flex items-center gap-4 px-6 py-5">
          <Icon
            aria-hidden="true"
            className={`size-12 shrink-0 ${iconClass}`}
          />
          <div>
            <dt className="text-base text-foreground">{label}</dt>
            <dd className="font-display text-4xl font-extrabold text-foreground">
              {formatCount(value)}
            </dd>
          </div>
        </div>
      ))}
    </dl>
  )
}
