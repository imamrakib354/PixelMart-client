// Labels for the statuses the API sends.
import type {
  Gateway,
  OrderStatus,
  PaymentStatus,
} from "@/lib/types/orderTypes"

export type { OrderStatus, PaymentStatus }

/** "pending" means the payment is not verified yet. */
export const orderStatusLabels: Record<OrderStatus, string> = {
  pending: "Processing",
  completed: "Completed",
  failed: "Failed",
  cancelled: "Cancelled",
  review: "Needs review",
}

export const paymentStatusLabels: Record<PaymentStatus, string> = {
  pending: "Pending",
  paid: "Paid",
  failed: "Failed",
  cancelled: "Cancelled",
  expired: "Expired",
  review: "In review",
}

export const gatewayLabels: Record<Gateway, string> = {
  stripe: "Stripe",
  sslcommerz: "SSLCommerz",
}

/** A short order number for tables. Searching it finds the order. */
export function shortOrderId(id: string) {
  return `#${id.slice(-8).toUpperCase()}`
}
