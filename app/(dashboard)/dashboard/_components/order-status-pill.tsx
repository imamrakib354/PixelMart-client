import { StatusPill } from "./status-pill"
import { orderStatusLabels, type OrderStatus } from "../_lib/order-status"
import {
  PixelAlert,
  PixelBan,
  PixelCheck,
  PixelCross,
  PixelWaiting,
} from "@/components/icons/pixel-icons"

const styles = {
  completed: { tone: "green", icon: PixelCheck },
  pending: { tone: "amber", icon: PixelWaiting },
  failed: { tone: "red", icon: PixelCross },
  cancelled: { tone: "red", icon: PixelBan },
  review: { tone: "amber", icon: PixelAlert },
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
