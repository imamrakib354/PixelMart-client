/** Order status shown to buyers and admins. "processing" means the payment is not verified yet. */
export type OrderStatus = "completed" | "processing" | "cancelled"

/** Payment status of an order, from the SSLCommerz validation. */
export type PaymentStatus = "paid" | "pending" | "failed"

export const orderStatusLabels: Record<OrderStatus, string> = {
  completed: "Completed",
  processing: "Processing",
  cancelled: "Cancelled",
}

export const paymentStatusLabels: Record<PaymentStatus, string> = {
  paid: "Paid",
  pending: "Pending",
  failed: "Failed",
}
