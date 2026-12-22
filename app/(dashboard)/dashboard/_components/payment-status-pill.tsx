import {
  BanIcon,
  CheckIcon,
  CircleAlertIcon,
  ClockIcon,
  TimerOffIcon,
  XIcon,
} from "lucide-react"

import { StatusPill } from "./status-pill"
import { paymentStatusLabels, type PaymentStatus } from "../_lib/order-status"

const styles = {
  paid: { tone: "green", icon: CheckIcon },
  pending: { tone: "amber", icon: ClockIcon },
  failed: { tone: "red", icon: XIcon },
  cancelled: { tone: "slate", icon: BanIcon },
  expired: { tone: "slate", icon: TimerOffIcon },
  review: { tone: "amber", icon: CircleAlertIcon },
} as const

/** Pill for a payment status. */
export function PaymentStatusPill({ status }: { status: PaymentStatus }) {
  const { tone, icon: Icon } = styles[status]
  return (
    <StatusPill tone={tone}>
      <Icon aria-hidden="true" className="size-4" strokeWidth={2.5} />
      {paymentStatusLabels[status]}
    </StatusPill>
  )
}
