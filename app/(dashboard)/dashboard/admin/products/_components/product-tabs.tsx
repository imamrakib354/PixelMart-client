import {
  ArchiveIcon,
  CheckCircle2Icon,
  ClockIcon,
  LayersIcon,
  XCircleIcon,
} from "lucide-react"

import { cardClass } from "../../_components/admin-styles"

// Sample counts for the design; All is shown as the selected tab.
const tabs = [
  {
    label: "All",
    count: 238,
    icon: LayersIcon,
    iconClass: "text-brand-teal",
    countClass: "bg-white text-brand-midnight",
    active: true,
  },
  {
    label: "Pending",
    count: 18,
    icon: ClockIcon,
    iconClass: "text-brand-teal",
    countClass: "bg-brand-tint text-brand-midnight",
    active: false,
  },
  {
    label: "Approved",
    count: 204,
    icon: CheckCircle2Icon,
    iconClass: "text-brand-teal",
    countClass: "bg-brand-tint text-brand-midnight",
    active: false,
  },
  {
    label: "Rejected",
    count: 16,
    icon: XCircleIcon,
    iconClass: "text-red-500",
    countClass: "bg-red-50 text-red-600",
    active: false,
  },
  {
    label: "Archived",
    count: 10,
    icon: ArchiveIcon,
    iconClass: "text-brand-steel",
    countClass: "bg-brand-tint text-brand-midnight",
    active: false,
  },
]

/** All / Pending / Approved / Rejected / Archived tabs with counts (not connected yet). */
export function ProductTabs() {
  return (
    <div
      role="tablist"
      aria-label="Product status"
      className={`${cardClass} grid grid-cols-2 gap-2 p-2 sm:grid-cols-3 xl:grid-cols-5`}
    >
      {tabs.map(
        ({ label, count, icon: Icon, iconClass, countClass, active }) => (
          <button
            key={label}
            type="button"
            role="tab"
            aria-selected={active}
            className={`inline-flex h-14 items-center justify-center gap-2 rounded-xl px-2 text-base font-bold transition-colors sm:gap-3 sm:px-5 sm:text-lg ${
              active
                ? "bg-brand-tint text-brand-midnight"
                : "text-brand-midnight hover:bg-brand-porcelain"
            }`}
          >
            <Icon
              aria-hidden="true"
              className={`size-6 shrink-0 ${iconClass}`}
            />
            {label}
            <span
              className={`rounded-full px-2.5 py-0.5 text-[15px] sm:px-3 sm:text-base ${countClass}`}
            >
              {count}
            </span>
          </button>
        )
      )}
    </div>
  )
}
