// What happened to an order, built from the order and its payment.
import type {
  OrderStatus,
  PaymentStatus,
  Transaction,
} from "@/lib/types/orderTypes"

export type ActivityStep = {
  label: string
  /** ISO date and time, null when it has not happened yet. */
  at: string | null
  state: "done" | "waiting" | "failed" | "upcoming"
  note?: string
}

const endings: Partial<Record<PaymentStatus, string>> = {
  failed: "Payment failed",
  cancelled: "Payment cancelled",
  expired: "Payment expired",
}

export function orderActivity(
  order: {
    createdAt: string
    paidAt: string | null
    paymentStatus: PaymentStatus
    orderStatus: OrderStatus
  },
  payment: Transaction | null
): ActivityStep[] {
  const note = payment?.transactionId
  const placed: ActivityStep = {
    label: "Order placed",
    at: order.createdAt,
    state: "done",
  }

  if (order.paymentStatus === "paid") {
    return [
      placed,
      {
        label: "Payment verified",
        at: payment?.verifiedAt ?? order.paidAt,
        state: "done",
        note,
      },
      { label: "Order completed", at: order.paidAt, state: "done" },
    ]
  }

  const ending = endings[order.paymentStatus]
  if (ending) {
    const at = payment?.updatedAt ?? null
    return [
      placed,
      { label: ending, at, state: "failed", note },
      {
        label:
          order.orderStatus === "failed" ? "Order failed" : "Order cancelled",
        at,
        state: "done",
      },
    ]
  }

  // Still waiting: not verified yet, or the gateway's answer needs a look.
  return [
    placed,
    {
      label:
        order.paymentStatus === "review"
          ? "Payment needs review"
          : "Waiting for payment verification",
      at: null,
      state: "waiting",
      note,
    },
    { label: "Order completed", at: null, state: "upcoming" },
  ]
}
