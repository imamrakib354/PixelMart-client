import Link from "next/link"
import {
  ArchiveIcon,
  CheckCircle2Icon,
  ClockIcon,
  LayersIcon,
  XCircleIcon,
} from "lucide-react"

import { cardClass } from "../../../_components/dashboard-styles"
import { toQueryString } from "@/lib/helpers/query-string"
import type { ListQuery } from "@/lib/types/orderTypes"
import type { SellerProductsResult } from "@/lib/types/productTypes"
import { cn } from "@/lib/utils"

const tabs = [
  { key: "all", label: "All", icon: LayersIcon, iconClass: "text-brand-teal" },
  {
    key: "approved",
    label: "Approved",
    icon: CheckCircle2Icon,
    iconClass: "text-emerald-600",
  },
  {
    key: "pending",
    label: "Pending",
    icon: ClockIcon,
    iconClass: "text-amber-600",
  },
  {
    key: "rejected",
    label: "Rejected",
    icon: XCircleIcon,
    iconClass: "text-red-500",
  },
  {
    key: "archived",
    label: "Archived",
    icon: ArchiveIcon,
    iconClass: "text-brand-steel",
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
              "inline-flex h-14 items-center justify-center gap-2.5 rounded-xl px-2 text-base font-bold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-brand-teal sm:text-lg",
              active
                ? "bg-brand-tint text-brand-midnight"
                : "text-brand-midnight hover:bg-brand-porcelain"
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
                  ? "bg-white"
                  : key === "rejected"
                    ? "bg-red-50 text-red-600"
                    : "bg-brand-tint"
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
