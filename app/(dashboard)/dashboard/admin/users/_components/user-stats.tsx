import { BanIcon, UsersIcon } from "lucide-react"

import { cardClass } from "../../_components/admin-styles"

// Sample numbers for the design; they will come from the database later.
const stats = [
  {
    label: "Total users",
    value: "128",
    icon: UsersIcon,
    tone: "bg-brand-tint text-brand-teal",
  },
  {
    label: "Active",
    value: "121",
    icon: UsersIcon,
    tone: "bg-emerald-50 text-emerald-600",
  },
  {
    label: "Blocked",
    value: "7",
    icon: BanIcon,
    tone: "bg-red-50 text-red-500",
  },
]

/** Total / active / blocked user counts. */
export function UserStats() {
  return (
    <dl
      className={`${cardClass} grid divide-brand-border sm:grid-cols-3 sm:divide-x`}
    >
      {stats.map(({ label, value, icon: Icon, tone }) => (
        <div key={label} className="flex items-center gap-4 px-6 py-5">
          <span
            className={`inline-flex size-14 items-center justify-center rounded-full ${tone}`}
          >
            <Icon aria-hidden="true" className="size-7" />
          </span>
          <div>
            <dt className="text-base text-brand-midnight">{label}</dt>
            <dd className="font-display text-4xl font-extrabold text-brand-midnight">
              {value}
            </dd>
          </div>
        </div>
      ))}
    </dl>
  )
}
