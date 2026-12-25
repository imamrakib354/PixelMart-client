import { StatusPill } from "./status-pill"
import { paymentStatusLabels, type PaymentStatus } from "../_lib/order-status"
import {
  PixelAlert,
  PixelBan,
  PixelCheck,
  PixelClock,
  PixelCross,
} from "@/components/icons/pixel-icons"

const styles = {
  paid: { tone: "green", icon: PixelCheck },
  pending: { tone: "amber", icon: PixelClock },
  failed: { tone: "red", icon: PixelCross },
  cancelled: { tone: "slate", icon: PixelBan },
  expired: { tone: "slate", icon: PixelClock },
  review: { tone: "amber", icon: PixelAlert },
} as const

/** Pill for a payment status. */
export function PaymentStatusPill({ status }: { status: PaymentStatus }) {
  const { tone, icon: Icon } = styles[status]
  return (
    <StatusPill tone={tone}>
      <Icon aria-hidden="true" className="size-4" />
      {paymentStatusLabels[status]}
    </StatusPill>
  )
}
