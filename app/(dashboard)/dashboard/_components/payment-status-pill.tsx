import { CheckIcon, ClockIcon, XIcon } from "lucide-react"

import { StatusPill } from "./status-pill"
import { paymentStatusLabels, type PaymentStatus } from "../_lib/order-status"

const styles = {
  paid: { tone: "green", icon: CheckIcon },
  pending: { tone: "amber", icon: ClockIcon },
  failed: { tone: "red", icon: XIcon },
} as const

/** Pill for a payment status (Paid, Pending or Failed). */
export function PaymentStatusPill({ status }: { status: PaymentStatus }) {
  const { tone, icon: Icon } = styles[status]
  return (
    <StatusPill tone={tone}>
      <Icon aria-hidden="true" className="size-4" strokeWidth={2.5} />
      {paymentStatusLabels[status]}
    </StatusPill>
  )
}
