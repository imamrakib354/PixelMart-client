import { cn } from "@/lib/utils"

export type PaymentTab = "all" | "paid" | "pending" | "failed" | "review"

const tabs: { value: PaymentTab; label: string; dot: string }[] = [
  { value: "all", label: "All payments", dot: "bg-brand-midnight" },
  { value: "paid", label: "Paid", dot: "bg-emerald-500" },
  { value: "pending", label: "Pending", dot: "bg-amber-500" },
  { value: "failed", label: "Failed", dot: "bg-red-500" },
  { value: "review", label: "Needs review", dot: "bg-violet-500" },
]

/** Status tabs with a coloured dot and the number of payments in each. */
export function PaymentTabs({
  active,
  counts,
  onChange,
}: {
  active: PaymentTab
  counts: Record<PaymentTab, number>
  onChange: (tab: PaymentTab) => void
}) {
  return (
    <div
      role="group"
      aria-label="Payment status"
      className="flex gap-2 overflow-x-auto pb-1"
    >
      {tabs.map((tab) => {
        const selected = tab.value === active
        return (
          <button
            key={tab.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(tab.value)}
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
          </button>
        )
      })}
    </div>
  )
}
