import { CheckCircle2Icon, ClockIcon, XCircleIcon } from "lucide-react"

import type { SellerApplication } from "@/lib/types/sellerTypes"
import { cn } from "@/lib/utils"

const styles = {
  pending: {
    label: "Pending",
    icon: ClockIcon,
    className: "border-warning-border bg-warning-surface text-warning-strong",
  },
  approved: {
    label: "Approved",
    icon: CheckCircle2Icon,
    className: "border-primary/30 bg-accent text-accent-foreground",
  },
  rejected: {
    label: "Rejected",
    icon: XCircleIcon,
    className:
      "border-destructive-border bg-destructive-surface text-destructive-strong",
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
