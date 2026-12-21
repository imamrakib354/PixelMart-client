import { CheckCircle2Icon, ClockIcon, XCircleIcon } from "lucide-react"

import { cardClass } from "../../_components/admin-styles"

// Sample counts for the design; Pending is shown as the selected tab.
const tabs = [
  {
    label: "Pending",
    count: 28,
    icon: ClockIcon,
    active: true,
    countClass: "bg-white text-brand-midnight",
  },
  {
    label: "Approved",
    count: 42,
    icon: CheckCircle2Icon,
    active: false,
    countClass: "bg-brand-tint text-brand-midnight",
  },
  {
    label: "Rejected",
    count: 6,
    icon: XCircleIcon,
    active: false,
    countClass: "bg-red-50 text-red-600",
  },
]

/** Pending / Approved / Rejected tabs with counts (not connected yet). */
export function ApplicationTabs() {
  return (
    <div
      role="tablist"
      aria-label="Application status"
      className={`${cardClass} grid gap-2 p-2 sm:grid-cols-3`}
    >
      {tabs.map(({ label, count, icon: Icon, active, countClass }) => (
        <button
          key={label}
          type="button"
          role="tab"
          aria-selected={active}
          className={`inline-flex h-14 items-center justify-center gap-3 rounded-xl px-5 text-lg font-bold transition-colors ${
            active
              ? "bg-brand-tint text-brand-midnight"
              : "text-brand-midnight hover:bg-brand-porcelain"
          }`}
        >
          <Icon
            aria-hidden="true"
            className={`size-6 ${label === "Rejected" ? "text-red-500" : "text-brand-teal"}`}
          />
          {label}
          <span className={`rounded-full px-3 py-0.5 text-base ${countClass}`}>
            {count}
          </span>
        </button>
      ))}
    </div>
  )
}
