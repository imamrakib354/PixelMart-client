import { effectivePrice, findDemoProduct } from "./demo-catalog"
import type { OrderStatus, PaymentStatus } from "./order-status"

// Demo orders and payments for the buyer My Purchases page and the admin Order and Payment
// Management pages. DESIGN ONLY: it will be replaced by real orders and SSLCommerz validations.
// Money is integer paisa. Only non-sensitive gateway fields are kept (never card numbers).

/** The buyer the buyer pages pretend to be signed in as. */
export const DEMO_BUYER = { name: "Aisha Khan", email: "aisha@example.com" }

export type DemoPayment = {
  transactionId: string
  gateway: "SSLCommerz"
  status: PaymentStatus
  /** What SSLCommerz answered when the payment was validated. */
  gatewayResponse: "VALID" | "PENDING" | "FAILED"
  /** ISO date and time, null until the gateway has validated the payment. */
  validatedAt: string | null
  /** The amount the gateway reports, null while it is unknown. */
  gatewayAmountPaisa: number | null
  currency: "BDT"
  /** Payment method name (never a card or account number). */
  method: string | null
  /** Gateway risk level, null until validated. */
  risk: "Low" | null
  /** Does the gateway's order ID match ours? Null until validated. */
  orderIdMatches: boolean | null
  /** Admin flag for payments that are stuck or inconsistent. */
  needsReview?: string
}

export type DemoOrder = {
  id: string
  /** ISO date and time. */
  placedAt: string
  buyer: { name: string; email: string }
  /** What the buyer paid for each product at the time of purchase. */
  items: { productId: string; pricePaisa: number }[]
  status: OrderStatus
  payment: DemoPayment
}

const at = (day: number, time: string) =>
  `2026-12-${String(day).padStart(2, "0")}T${time}+06:00`

const item = (productId: string) => ({
  productId,
  pricePaisa: effectivePrice(findDemoProduct(productId)),
})

const buyers = {
  aisha: DEMO_BUYER,
  tanvir: { name: "Tanvir Hasan", email: "tanvir@example.com" },
  sadia: { name: "Sadia Karim", email: "sadia@example.com" },
  imran: { name: "Imran Ali", email: "imran@example.com" },
  rafiul: { name: "Rafiul Islam", email: "rafi@example.com" },
}

/** A validated, paid payment. */
function paid(
  transactionId: string,
  validatedAt: string,
  amount: number,
  method: string
): DemoPayment {
  return {
    transactionId,
    gateway: "SSLCommerz",
    status: "paid",
    gatewayResponse: "VALID",
    validatedAt,
    gatewayAmountPaisa: amount,
    currency: "BDT",
    method,
    risk: "Low",
    orderIdMatches: true,
  }
}

/** A payment the gateway has not validated yet. */
function pending(transactionId: string, needsReview?: string): DemoPayment {
  return {
    transactionId,
    gateway: "SSLCommerz",
    status: "pending",
    gatewayResponse: "PENDING",
    validatedAt: null,
    gatewayAmountPaisa: null,
    currency: "BDT",
    method: null,
    risk: null,
    orderIdMatches: null,
    needsReview,
  }
}

/** A payment the gateway refused or the buyer abandoned. */
function failed(transactionId: string): DemoPayment {
  return {
    transactionId,
    gateway: "SSLCommerz",
    status: "failed",
    gatewayResponse: "FAILED",
    validatedAt: null,
    gatewayAmountPaisa: null,
    currency: "BDT",
    method: null,
    risk: null,
    orderIdMatches: null,
  }
}

/** The latest orders (page 1), newest first. */
export const demoOrders: DemoOrder[] = [
  {
    id: "#PM-1086",
    placedAt: at(22, "09:41:00"),
    buyer: buyers.aisha,
    items: [item("p-003")],
    status: "processing",
    payment: pending("TXN-7A91P4"),
  },
  {
    id: "#PM-1084",
    placedAt: at(21, "10:32:00"),
    buyer: buyers.aisha,
    items: [item("p-002"), item("p-004")],
    status: "completed",
    payment: paid("TXN-8F42K9", at(21, "10:34:00"), 238000, "bKash"),
  },
  {
    id: "#PM-1081",
    placedAt: at(20, "15:10:00"),
    buyer: buyers.tanvir,
    items: [item("p-003")],
    status: "completed",
    payment: paid("TXN-3H28M5", at(20, "15:12:00"), 199000, "VISA"),
  },
  {
    id: "#PM-1079",
    placedAt: at(19, "22:10:00"),
    buyer: buyers.sadia,
    items: [item("p-005")],
    status: "processing",
    payment: pending(
      "TXN-6M09V1",
      "Pending for more than 24 hours. Re-verify it with the gateway."
    ),
  },
  {
    id: "#PM-1076",
    placedAt: at(19, "12:30:00"),
    buyer: buyers.sadia,
    items: [item("p-006")],
    status: "completed",
    payment: paid("TXN-1Q56T8", at(19, "12:32:00"), 129000, "Nagad"),
  },
  {
    id: "#PM-1072",
    placedAt: at(18, "18:05:00"),
    buyer: buyers.aisha,
    items: [item("p-001")],
    status: "completed",
    payment: paid("TXN-5K71Q2", at(18, "18:07:00"), 129000, "VISA"),
  },
  {
    id: "#PM-1068",
    placedAt: at(16, "12:44:00"),
    buyer: buyers.imran,
    items: [item("p-002")],
    status: "completed",
    payment: paid("TXN-9D30W6", at(16, "12:46:00"), 149000, "bKash"),
  },
  {
    id: "#PM-1063",
    placedAt: at(14, "20:15:00"),
    buyer: buyers.rafiul,
    items: [item("p-005")],
    status: "cancelled",
    payment: failed("TXN-2C67L8"),
  },
  {
    id: "#PM-1050",
    placedAt: at(12, "16:02:00"),
    buyer: buyers.aisha,
    items: [item("p-004")],
    status: "cancelled",
    payment: failed("TXN-4R88N3"),
  },
  {
    id: "#PM-1042",
    placedAt: at(10, "11:25:00"),
    buyer: buyers.aisha,
    items: [item("p-005"), item("p-006")],
    status: "completed",
    payment: paid("TXN-9C14Z7", at(10, "11:27:00"), 208000, "VISA"),
  },
]

/** What the order costs: the sum of its items. */
export function orderTotal(order: DemoOrder) {
  return order.items.reduce((sum, line) => sum + line.pricePaisa, 0)
}

/** The orders of the signed-in buyer (buyer pages only). */
export const buyerOrders = demoOrders.filter(
  (order) => order.buyer.email === DEMO_BUYER.email
)

/** Figures for all of the buyer's orders (not only the rows on this page). */
export const buyerSummary = {
  orders: 12,
  productsOwned: 15,
  totalSpentPaisa: 1854000,
  awaitingPayment: 1,
}

/** Counts for all orders and payments (not only the rows on this page). */
export const orderCounts = {
  all: 126,
  completed: 104,
  processing: 9,
  cancelled: 13,
}
export const paymentCounts = {
  all: 138,
  paid: 104,
  pending: 9,
  failed: 25,
  needsReview: 1,
}

export type ActivityStep = {
  label: string
  /** ISO date and time, null when it has not happened yet. */
  at: string | null
  state: "done" | "waiting" | "failed" | "upcoming"
  note?: string
}

/** Adds minutes to an ISO time (demo events follow the order by a minute or two). */
const later = (iso: string, minutes: number) =>
  new Date(Date.parse(iso) + minutes * 60_000).toISOString()

/** What happened to an order, in order. The payment decides how it ends. */
export function orderActivity(order: DemoOrder): ActivityStep[] {
  const placed: ActivityStep = {
    label: "Order placed",
    at: order.placedAt,
    state: "done",
  }
  const { payment } = order

  if (payment.status === "paid" && payment.validatedAt) {
    return [
      placed,
      {
        label: "Payment verified",
        at: payment.validatedAt,
        state: "done",
        note: payment.transactionId,
      },
      {
        label: "Order completed",
        at: later(payment.validatedAt, 1),
        state: "done",
      },
    ]
  }
  if (payment.status === "pending") {
    return [
      placed,
      {
        label: "Waiting for payment verification",
        at: null,
        state: "waiting",
        note: payment.transactionId,
      },
      { label: "Order completed", at: null, state: "upcoming" },
    ]
  }
  return [
    placed,
    {
      label: "Payment failed",
      at: later(order.placedAt, 2),
      state: "failed",
      note: payment.transactionId,
    },
    { label: "Order cancelled", at: later(order.placedAt, 3), state: "done" },
  ]
}
