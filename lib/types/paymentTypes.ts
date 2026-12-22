// Types for checkout and payments (lib/actions/payment.ts). Money is integer paisa.
import type { ProductFileType } from "@/lib/types/productTypes"

export type Gateway = "stripe" | "sslcommerz"

export type PaymentStatus =
  "pending" | "paid" | "failed" | "cancelled" | "expired" | "review"

/** Order summary calculated by the API (POST /payments/quote). */
export type Quote = {
  items: {
    productId: string
    name: string
    thumbnailUrl: string
    fileType: ProductFileType
    pricePaisa: number
    /** What the buyer pays (the discount price when there is one). */
    sellingPricePaisa: number
  }[]
  subtotalPaisa: number
  discountPaisa: number
  totalPaisa: number
}

/** Sent to the API when the buyer presses Pay (POST /payments/init). */
export type PaymentInput = {
  productIds: string[]
  gateway: Gateway
  /** The total the buyer saw. The API refuses the payment when the price has changed. */
  expectedPaisa: number
  /** SSLCommerz only. */
  phone?: string
  address?: string
  city?: string
  postcode?: string
}

/** The buyer's own payment (POST /payments/status). */
export type PaymentInfo = {
  transactionId: string
  orderId: string
  gateway: Gateway
  status: PaymentStatus
  amountPaisa: number
  items: Quote["items"]
  subtotalPaisa: number
  discountPaisa: number
  /** ISO date: when it was paid, or when an unpaid attempt was started. */
  date: string
}
