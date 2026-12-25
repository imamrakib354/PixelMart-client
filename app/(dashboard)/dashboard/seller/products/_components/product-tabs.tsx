import Link from "next/link"

import { cardClass } from "../../../_components/dashboard-styles"
import {
  PixelArchive,
  PixelCheck,
  PixelClock,
  PixelCross,
  PixelLayers,
} from "@/components/icons/pixel-icons"
import { toQueryString } from "@/lib/helpers/query-string"
import type { ListQuery } from "@/lib/types/orderTypes"
import type { SellerProductsResult } from "@/lib/types/productTypes"
import { cn } from "@/lib/utils"

const tabs = [
  {
    key: "all",
    label: "All",
    icon: PixelLayers,
    iconClass: "pixel-bright text-primary dark:pixel-tint",
  },
  {
    key: "approved",
    label: "Approved",
    icon: PixelCheck,
    iconClass: "pixel-cut text-success",
  },
  {
    key: "pending",
    label: "Pending",
    icon: PixelClock,
    iconClass: "pixel-cut text-warning",
  },
  {
    key: "rejected",
    label: "Rejected",
    icon: PixelCross,
    iconClass: "pixel-cut text-destructive",
  },
  {
    key: "archived",
    label: "Archived",
    icon: PixelArchive,
    iconClass: "text-muted-foreground",
  },
] as const

/** Status tabs with product counts. Each tab is a link. */
export function ProductTabs({
  params,
  counts,
}: {
  params: ListQuery
  counts: SellerProductsResult["counts"]
}) {
  const selected = params.status || "all"

  return (
    <nav
      aria-label="Product status"
      className={cn(
        cardClass,
        "grid grid-cols-2 gap-2 p-2 sm:grid-cols-3 xl:grid-cols-5"
      )}
    >
      {tabs.map(({ key, label, icon: Icon, iconClass }) => {
        const active = key === selected
        // Keeps the other filters and goes back to page 1.
        const query = toQueryString({
          ...params,
          status: key === "all" ? "" : key,
          page: "",
        })
        return (
          <Link
            key={key}
            href={`/dashboard/seller/products${query}`}
            scroll={false}
            aria-current={active ? "true" : undefined}
            className={cn(
              "inline-flex h-14 items-center justify-center gap-2.5 rounded-xl px-2 text-base font-bold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-lg",
              active
                ? "bg-accent text-foreground"
                : "text-foreground hover:bg-hover"
            )}
          >
            <Icon
              aria-hidden="true"
              className={cn("size-6 shrink-0", iconClass)}
            />
            {label}
            <span
              className={cn(
                "rounded-full px-2.5 py-0.5 text-[15px]",
                active
                  ? "bg-card"
                  : key === "rejected"
                    ? "bg-destructive-surface text-destructive-strong"
                    : "bg-accent"
              )}
            >
              {counts[key]}
            </span>
          </Link>
        )
      })}
    </nav>
  )
}
