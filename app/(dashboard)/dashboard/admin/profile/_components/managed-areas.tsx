import Link from "next/link"
import {
  CreditCardIcon,
  FileUserIcon,
  PackageIcon,
  ShoppingCartIcon,
  StarIcon,
  UsersIcon,
} from "lucide-react"

import { ProfilePanel } from "../../../_components/profile/profile-panel"
import { formatCount } from "@/lib/format"
import type { AdminDashboard } from "@/lib/types/dashboardTypes"
import { cn } from "@/lib/utils"

/** The six admin pages as links. The ones with work waiting stand out in amber. */
export function ManagedAreas({
  stats,
  publishedReviews,
}: {
  stats: AdminDashboard["stats"]
  /** Null when the reviews could not be loaded. */
  publishedReviews: number | null
}) {
  const areas = [
    {
      label: "Seller applications",
      href: "/dashboard/admin/sellers",
      icon: FileUserIcon,
      waiting: stats.pending.applications,
      note: "Nothing waiting",
    },
    {
      label: "Products",
      href: "/dashboard/admin/products",
      icon: PackageIcon,
      waiting: stats.pending.products,
      note: "Nothing waiting",
    },
    {
      label: "Users",
      href: "/dashboard/admin/users",
      icon: UsersIcon,
      note: `${formatCount(stats.users.total)} accounts`,
    },
    {
      label: "Orders",
      href: "/dashboard/admin/orders",
      icon: ShoppingCartIcon,
      note: `${formatCount(stats.totalOrders)} in total`,
    },
    {
      label: "Payments",
      href: "/dashboard/admin/payments",
      icon: CreditCardIcon,
      note: `${formatCount(stats.paidOrders)} paid orders`,
    },
    {
      label: "Reviews",
      href: "/dashboard/admin/reviews",
      icon: StarIcon,
      note:
        publishedReviews === null
          ? "Open reviews"
          : `${formatCount(publishedReviews)} published`,
    },
  ]

  return (
    <ProfilePanel title="What you manage">
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
        {areas.map(({ label, href, icon: Icon, waiting = 0, note }) => (
          <li key={href}>
            <Link
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-xl border px-3.5 py-3.5 transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring",
                waiting > 0
                  ? "border-warning-border bg-warning-surface/50 text-warning-strong hover:border-warning"
                  : "border-border bg-card text-primary hover:border-primary"
              )}
            >
              <Icon aria-hidden="true" className="size-6 shrink-0" />
              <span className="min-w-0">
                <span className="block font-bold text-foreground">
                  {label}
                </span>
                <span
                  className={cn(
                    "block text-sm",
                    waiting > 0 ? "font-semibold" : "text-muted-foreground"
                  )}
                >
                  {waiting > 0 ? `${formatCount(waiting)} waiting` : note}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </ProfilePanel>
  )
}
