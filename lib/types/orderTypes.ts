// Types for My Purchases, seller Sales and Earnings, and admin Orders and Payments
// (lib/actions/orders.ts). Money is integer paisa and dates are ISO strings.
import type { Pagination } from "@/lib/types/adminTypes"
import type { Gateway, PaymentStatus } from "@/lib/types/paymentTypes"
import type { ProductFileType } from "@/lib/types/productTypes"

export type { Gateway, Pagination, PaymentStatus }

export type OrderStatus =
  "pending" | "completed" | "failed" | "cancelled" | "review"

/** A product as it was bought. */
export type OrderLine = {
  productId: string
  name: string
  thumbnailUrl: string
  fileType: ProductFileType
  quantity: number
  pricePaisa: number
  sellingPricePaisa: number
}

/** The safe fields of one payment attempt. */
export type Transaction = {
  gateway: Gateway
  transactionId: string
  amountPaisa: number
  currency: "BDT"
  status: PaymentStatus
  verifiedAt: string | null
  createdAt: string
  updatedAt: string
}

/** What admins also see, for support and auditing. */
export type AuditTransaction = Transaction & {
  validationStatus: string | null
  providerReference: string | null
}

export type BuyerOrder = {
  id: string
  createdAt: string
  paidAt: string | null
  items: OrderLine[]
  subtotalPaisa: number
  discountPaisa: number
  totalPaisa: number
  paymentStatus: PaymentStatus
  orderStatus: OrderStatus
}

export type BuyerOrderDetail = BuyerOrder & { payment: Transaction | null }

export type BuyerOrdersResult = {
  orders: BuyerOrder[]
  stats: {
    orders: number
    productsOwned: number
    totalSpentPaisa: number
    awaitingPayment: number
  }
  pagination: Pagination
}

export type AdminOrder = {
  id: string
  buyer: { name: string; email: string }
  items: OrderLine[]
  totalPaisa: number
  paymentStatus: PaymentStatus
  orderStatus: OrderStatus
  createdAt: string
  paidAt: string | null
}

export type AdminOrderDetail = Omit<AdminOrder, "items"> & {
  items: (OrderLine & { sellerName: string })[]
  subtotalPaisa: number
  discountPaisa: number
  payment: AuditTransaction | null
}

export type AdminOrdersResult = {
  orders: AdminOrder[]
  stats: {
    total: number
    completed: number
    processing: number
    cancelled: number
    review: number
  }
  pagination: Pagination
}

export type AdminPayment = Transaction & {
  id: string
  orderId: string
  buyer: { name: string; email: string }
}

export type AdminPaymentDetail = AdminPayment &
  AuditTransaction & { order: AdminOrder | null }

export type AdminPaymentsResult = {
  payments: AdminPayment[]
  counts: Record<PaymentStatus | "all", number>
  pagination: Pagination
}

/** One product a seller sold in a paid order. */
export type SaleRow = {
  orderId: string
  productId: string
  name: string
  thumbnailUrl: string
  fileType: ProductFileType
  paidAt: string
  quantity: number
  grossPaisa: number
  commissionPaisa: number
  earningsPaisa: number
}

export type SaleTotals = {
  items: number
  grossPaisa: number
  commissionPaisa: number
  earningsPaisa: number
}

export type SellerSalesResult = {
  items: SaleRow[]
  /** Everything the table's filters match, on all pages. */
  totals: SaleTotals
  /** The whole chosen period. */
  summary: SaleTotals
  /** The month before, to compare with. */
  previous: { items: number; grossPaisa: number } | null
  daily: { day: string; grossPaisa: number }[]
  products: {
    productId: string
    name: string
    thumbnailUrl: string
    items: number
    grossPaisa: number
  }[]
  soldProducts: { id: string; name: string }[]
  /** Months with sales, e.g. "2026-12", newest first. */
  months: string[]
  pagination: Pagination
}

export type Statement = SaleTotals & { month: string }

export type SellerEarningsResult = {
  year: number
  years: number[]
  totals: SaleTotals
  allTime: SaleTotals
  statements: Statement[]
  /** The month whose history is shown. */
  selected: string | null
  history: SaleRow[]
  pagination: Pagination
}

/** Values read from a list page's URL. */
export type ListQuery = Record<string, string | undefined>
