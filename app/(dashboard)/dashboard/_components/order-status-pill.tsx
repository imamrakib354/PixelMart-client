import {
  BanIcon,
  CheckCircle2Icon,
  CircleAlertIcon,
  LoaderIcon,
  XCircleIcon,
} from "lucide-react"

import { StatusPill } from "./status-pill"
import { orderStatusLabels, type OrderStatus } from "../_lib/order-status"

const styles = {
  completed: { tone: "green", icon: CheckCircle2Icon },
  pending: { tone: "amber", icon: LoaderIcon },
  failed: { tone: "red", icon: XCircleIcon },
  cancelled: { tone: "red", icon: BanIcon },
  review: { tone: "amber", icon: CircleAlertIcon },
} as const

/** Pill for an order status. */
export function OrderStatusPill({ status }: { status: OrderStatus }) {
  const { tone, icon: Icon } = styles[status]
  return (
    <StatusPill tone={tone}>
      <Icon aria-hidden="true" className="size-4" />
      {orderStatusLabels[status]}
    </StatusPill>
  )
}
