import { BanIcon, CheckCircle2Icon, LoaderIcon } from "lucide-react"

import { StatusPill } from "./status-pill"
import { orderStatusLabels, type OrderStatus } from "../_lib/order-status"

const styles = {
  completed: { tone: "green", icon: CheckCircle2Icon },
  processing: { tone: "amber", icon: LoaderIcon },
  cancelled: { tone: "red", icon: BanIcon },
} as const

/** Pill for an order status (Completed, Processing or Cancelled). */
export function OrderStatusPill({ status }: { status: OrderStatus }) {
  const { tone, icon: Icon } = styles[status]
  return (
    <StatusPill tone={tone}>
      <Icon aria-hidden="true" className="size-4" />
      {orderStatusLabels[status]}
    </StatusPill>
  )
}
