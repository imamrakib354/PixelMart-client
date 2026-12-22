import Link from "next/link"

import { toQueryString } from "@/lib/helpers/query-string"
import type { ListQuery, PaymentStatus } from "@/lib/types/orderTypes"
import { cn } from "@/lib/utils"

const tabs: { value: PaymentStatus | "all"; label: string; dot: string }[] = [
  { value: "all", label: "All payments", dot: "bg-brand-midnight" },
  { value: "paid", label: "Paid", dot: "bg-emerald-500" },
  { value: "pending", label: "Pending", dot: "bg-amber-500" },
  { value: "failed", label: "Failed", dot: "bg-red-500" },
  { value: "cancelled", label: "Cancelled", dot: "bg-slate-500" },
  { value: "expired", label: "Expired", dot: "bg-slate-300" },
  { value: "review", label: "Needs review", dot: "bg-violet-500" },
]

/** Status tabs with a coloured dot and the number of payments in each. Each one is a link. */
export function PaymentTabs({
  params,
  counts,
}: {
  params: ListQuery
  counts: Record<PaymentStatus | "all", number>
}) {
  const active = params.status || "all"

  return (
    <nav
      aria-label="Payment status"
      className="flex gap-2 overflow-x-auto pb-1"
    >
      {tabs.map((tab) => {
        const selected = tab.value === active
        // Keeps the other filters and goes back to page 1.
        const query = toQueryString({
          ...params,
          status: tab.value === "all" ? "" : tab.value,
          page: "",
        })
        return (
          <Link
            key={tab.value}
            href={`/dashboard/admin/payments${query}`}
            scroll={false}
            aria-current={selected ? "true" : undefined}
            className={cn(
              "inline-flex h-12 shrink-0 items-center gap-2.5 rounded-xl border px-4 text-base font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-brand-teal",
              selected
                ? "border-brand-teal bg-brand-tint text-brand-teal-hover"
                : "border-brand-border bg-white text-brand-midnight hover:bg-brand-porcelain"
            )}
          >
            <span
              aria-hidden="true"
              className={cn("size-2.5 rounded-full", tab.dot)}
            />
            {tab.label}
            <span className="rounded-full bg-white px-2 py-0.5 text-sm tabular-nums ring-1 ring-brand-border">
              {counts[tab.value]}
            </span>
          </Link>
        )
      })}
    </nav>
  )
}
