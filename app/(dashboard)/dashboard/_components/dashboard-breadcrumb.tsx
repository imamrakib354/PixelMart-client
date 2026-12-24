"use client"

import { usePathname } from "next/navigation"

import {
  dashboardNavigation,
  findActiveItem,
  type DashboardRole,
} from "./dashboard-navigation"

function humanize(segment: string) {
  // A record id (e.g. /products/<id>) is shown as "Details".
  if (/^[a-f0-9]{24}$/.test(segment)) return "Details"
  return segment.replace(/-/g, " ").replace(/^\w/, (c) => c.toUpperCase())
}

/** "Dashboard / Page" trail built from the current route; the last item is the current page. */
export function DashboardBreadcrumb({ role }: { role: DashboardRole }) {
  const pathname = usePathname()
  const active = findActiveItem(role, pathname)
  const { basePath } = dashboardNavigation[role]

  // Page label, plus any deeper segments (e.g. a detail page under a list).
  const trail: string[] = []
  const rest = active
    ? pathname.slice(active.href.length)
    : pathname.slice(basePath.length)
  if (active) trail.push(active.label)
  for (const segment of rest.split("/").filter(Boolean))
    trail.push(humanize(segment))
  if (trail.length === 0) trail.push("Overview")

  const items = ["Dashboard", ...trail]

  return (
    <nav aria-label="Breadcrumb" className="min-w-0">
      <ol className="flex items-center gap-2 text-base">
        {items.map((label, index) => {
          const last = index === items.length - 1
          return (
            <li
              key={`${label}-${index}`}
              className="flex min-w-0 items-center gap-2"
            >
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className="hidden text-muted-foreground sm:inline"
                >
                  /
                </span>
              )}
              <span
                aria-current={last ? "page" : undefined}
                className={
                  last
                    ? "truncate font-bold text-foreground"
                    : "hidden whitespace-nowrap text-muted-foreground sm:inline"
                }
              >
                {label}
              </span>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
