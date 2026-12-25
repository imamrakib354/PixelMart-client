"use client"

import Link from "next/link"
import { usePathname, useSearchParams } from "next/navigation"

import { cardClass } from "../../../_components/dashboard-styles"
import {
  PixelArchive,
  PixelCheck,
  PixelClock,
  PixelCross,
  PixelLayers,
} from "@/components/icons/pixel-icons"
import type { AdminProductsResult } from "@/lib/types/adminTypes"

const tabs = [
  {
    status: "all",
    label: "All",
    icon: PixelLayers,
    iconClass: "pixel-bright text-primary dark:pixel-tint",
    countClass: "bg-accent text-foreground",
  },
  {
    status: "pending",
    label: "Pending",
    icon: PixelClock,
    iconClass: "pixel-cut text-primary",
    countClass: "bg-accent text-foreground",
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
  {
    status: "archived",
    label: "Archived",
    icon: PixelArchive,
    iconClass: "text-muted-foreground",
    countClass: "bg-accent text-foreground",
  },
] as const

/** Status tabs with real counts. A tab changes ?status=, keeps the other filters and goes to page 1. */
export function ProductTabs({
  stats,
}: {
  stats: AdminProductsResult["stats"]
}) {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const status = searchParams.get("status")
  const current = tabs.some((tab) => tab.status === status) ? status : "all"

  function tabHref(tabStatus: string) {
    const params = new URLSearchParams(searchParams.toString())
    if (tabStatus === "all") {
      params.delete("status")
    } else {
      params.set("status", tabStatus)
    }
    params.delete("page")
    const query = params.toString()
    return query ? `${pathname}?${query}` : pathname
  }

  return (
    <nav
      aria-label="Product status"
      className={`${cardClass} grid grid-cols-2 gap-2 p-2 sm:grid-cols-3 xl:grid-cols-5`}
    >
      {tabs.map(
        ({ status: tabStatus, label, icon: Icon, iconClass, countClass }) => {
          const active = tabStatus === current
          return (
            <Link
              key={tabStatus}
              href={tabHref(tabStatus)}
              aria-current={active ? "page" : undefined}
              className={`inline-flex h-14 items-center justify-center gap-2 rounded-xl px-2 text-base font-bold transition-colors sm:gap-3 sm:px-5 sm:text-lg ${
                active
                  ? "bg-accent text-foreground"
                  : "text-foreground hover:bg-hover"
              }`}
            >
              <Icon
                aria-hidden="true"
                className={`size-6 shrink-0 ${iconClass}`}
              />
              {label}
              <span
                className={`rounded-full px-2.5 py-0.5 text-[15px] sm:px-3 sm:text-base ${
                  active ? "bg-card text-foreground" : countClass
                }`}
              >
                {stats[tabStatus]}
              </span>
            </Link>
          )
        }
      )}
    </nav>
  )
}
