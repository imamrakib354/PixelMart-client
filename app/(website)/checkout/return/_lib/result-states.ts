import {
  BanIcon,
  CheckIcon,
  ClockIcon,
  SearchXIcon,
  ShieldAlertIcon,
  TimerOffIcon,
  XIcon,
  type LucideIcon,
} from "lucide-react"

import type { PaymentStatus } from "@/lib/types/paymentTypes"

export type Tone = "success" | "danger" | "warning" | "info" | "neutral"

export type ResultState = {
  tone: Tone
  icon: LucideIcon
  title: string
  message: string
  /** Short word on the order card. */
  label: string
}

export const resultStates: Record<PaymentStatus, ResultState> = {
  paid: {
    tone: "success",
    icon: CheckIcon,
    title: "Payment successful!",
    message: "Your purchase is complete. The product is now yours.",
    label: "Paid",
  },
  failed: {
    tone: "danger",
    icon: XIcon,
    title: "Payment failed",
    message:
      "Nothing was bought. Try again or choose a different payment method.",
    label: "Failed",
  },
  cancelled: {
    tone: "warning",
    icon: BanIcon,
    title: "Payment cancelled",
    message: "Nothing was bought. You can pay whenever you are ready.",
    label: "Cancelled",
  },
  expired: {
    tone: "neutral",
    icon: TimerOffIcon,
    title: "Payment expired",
    message: "The payment page closed before you paid. Start a new payment.",
    label: "Expired",
  },
  pending: {
    tone: "info",
    icon: ClockIcon,
    title: "Confirming your payment",
    message:
      "We have not received it yet. If you just paid, wait a moment and check again.",
    label: "Pending",
  },
  review: {
    tone: "warning",
    icon: ShieldAlertIcon,
    title: "Payment in review",
    message:
      "PixelMart has to check this payment. Please do not pay again; keep the reference below.",
    label: "In review",
  },
}

/** When the payment itself cannot be shown (unknown reference or the API is down). */
export function unavailableState(message: string): ResultState {
  return {
    tone: "neutral",
    icon: SearchXIcon,
    title: "Payment not available",
    message,
    label: "Unknown",
  }
}
