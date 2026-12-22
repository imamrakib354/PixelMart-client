import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import {
  liftClass,
  panelClass,
  strongClass,
} from "../../../_components/overview/overview-styles"
import { dashboardNavigation } from "../../../_components/dashboard-navigation"
import { cn } from "@/lib/utils"

const labels = ["Add Product", "My Products", "Sales", "Earnings", "Reviews"]

/** Shortcuts to the seller's other pages (the same links and icons as the sidebar). */
export function QuickLinks() {
  const items = dashboardNavigation.seller.items.filter((item) =>
    labels.includes(item.label)
  )

  return (
    <nav aria-label="Quick links">
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {items.map(({ label, href, icon: Icon }) => (
          <li key={href}>
            <Link
              href={href}
              className={cn(
                panelClass,
                liftClass,
                "group flex h-16 items-center gap-3 px-4 font-bold",
                strongClass
              )}
            >
              <Icon
                aria-hidden="true"
                className="size-5 text-brand-teal dark:text-brand-turquoise"
              />
              {label}
              <ArrowRightIcon
                aria-hidden="true"
                className="ml-auto size-4 text-brand-steel transition-transform group-hover:translate-x-1 dark:text-brand-on-dark-muted"
              />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
