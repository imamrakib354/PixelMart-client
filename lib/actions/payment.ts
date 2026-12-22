"use server"

import { apiFetch } from "@/lib/helpers/api-fetch"
import type {
  Gateway,
  PaymentInfo,
  PaymentInput,
  Quote,
} from "@/lib/types/paymentTypes"
import type { ActionResult } from "@/lib/types/productTypes"

const NETWORK_ERROR = "Could not reach the server. Please try again."

// The only pages the buyer may be sent to (both are test/sandbox payments).
const gatewayOrigins: Record<Gateway, string> = {
  stripe: "https://checkout.stripe.com",
  sslcommerz: "https://sandbox.sslcommerz.com",
}

/** Loads the order summary for the chosen products (POST /payments/quote). */
export async function getQuote(
  productIds: string[]
): Promise<ActionResult<Quote>> {
  try {
    const response = await apiFetch("/payments/quote", {
      method: "POST",
      body: JSON.stringify({ productIds }),
    })
    const data = await response.json().catch(() => null)
    if (!response.ok || !Array.isArray(data?.items)) {
      return { error: data?.message ?? "Could not load the order summary." }
    }
    return data as Quote
  } catch {
    return { error: NETWORK_ERROR }
  }
}

/** Starts a payment (POST /payments/init) and returns the page the buyer must go to next. */
export async function startPayment(
  input: PaymentInput
): Promise<ActionResult<{ url: string }>> {
  try {
    const response = await apiFetch("/payments/init", {
      method: "POST",
      body: JSON.stringify(input),
    })
    const data = await response.json().catch(() => null)
    if (!response.ok || !data?.transactionId) {
      return { error: data?.message ?? "Could not start the payment." }
    }

    // No payment page: the buyer already has an open payment for this product.
    if (!data.paymentUrl) {
      return { url: `/checkout/return?payment=${data.transactionId}` }
    }
    if (new URL(data.paymentUrl).origin !== gatewayOrigins[input.gateway]) {
      return { error: "The payment page address is not valid." }
    }
    return { url: data.paymentUrl }
  } catch {
    return { error: NETWORK_ERROR }
  }
}

/** Loads the buyer's own payment, checked with the gateway (POST /payments/status). */
export async function getPaymentStatus(
  transactionId: string
): Promise<ActionResult<PaymentInfo>> {
  try {
    const response = await apiFetch("/payments/status", {
      method: "POST",
      body: JSON.stringify({ transactionId }),
    })
    const data = await response.json().catch(() => null)
    if (!response.ok || !data?.status) {
      return { error: data?.message ?? "Could not check the payment." }
    }
    return data as PaymentInfo
  } catch {
    return { error: NETWORK_ERROR }
  }
}

/** Closes the buyer's open Stripe page (POST /payments/stripe/cancel). */
export async function cancelStripePayment(
  transactionId: string
): Promise<ActionResult<object>> {
  try {
    const response = await apiFetch("/payments/stripe/cancel", {
      method: "POST",
      body: JSON.stringify({ transactionId }),
    })
    if (response.ok) return {}
    const data = await response.json().catch(() => null)
    return { error: data?.message ?? "Could not cancel the payment." }
  } catch {
    return { error: NETWORK_ERROR }
  }
}

/** When the signed-in buyer bought the product, or null (GET /orders/ownership/:productId). */
export async function getPurchaseDate(
  productId: string
): Promise<string | null> {
  try {
    const response = await apiFetch(`/orders/ownership/${productId}`)
    if (!response.ok) return null
    const data = await response.json()
    return data.purchasedAt ?? null
  } catch {
    return null
  }
}
