import { CheckCircle2Icon, ClockIcon, XCircleIcon } from "lucide-react"

import type { SellerApplication } from "@/lib/types/sellerTypes"
import { cn } from "@/lib/utils"

const styles = {
  pending: {
    label: "Pending",
    icon: ClockIcon,
    className: "border-amber-200 bg-amber-100 text-amber-800",
  },
  approved: {
    label: "Approved",
    icon: CheckCircle2Icon,
    className: "border-brand-teal/30 bg-brand-tint text-brand-teal-hover",
  },
  rejected: {
    label: "Rejected",
    icon: XCircleIcon,
    className: "border-red-200 bg-red-50 text-red-700",
  },
} as const

/** Pill showing the application status: amber Pending, teal Approved, red Rejected. */
export function SellerStatusBadge({
  status,
}: {
  status: SellerApplication["status"]
}) {
  const { label, icon: Icon, className } = styles[status]
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-4 py-1 text-sm font-semibold",
        className
      )}
    >
      <Icon aria-hidden="true" className="size-4" />
      {label}
    </span>
  )
}
