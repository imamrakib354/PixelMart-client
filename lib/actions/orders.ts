"use server"

// Orders, sales and payments. Every call sends the signed-in user's JWT, and Express decides from it
// whose records are returned.
import { apiFetch } from "@/lib/helpers/api-fetch"
import { toQueryString } from "@/lib/helpers/query-string"
import type {
  AdminOrderDetail,
  AdminOrdersResult,
  AdminPaymentDetail,
  AdminPaymentsResult,
  BuyerOrderDetail,
  BuyerOrdersResult,
  ListQuery,
  SellerEarningsResult,
  SellerSalesResult,
} from "@/lib/types/orderTypes"
import type { ActionResult } from "@/lib/types/productTypes"

/** GETs a protected route. `key` is a field the answer must have. */
async function getData<T>(
  path: string,
  key: keyof T & string,
  fallback: string
): Promise<ActionResult<T>> {
  try {
    const response = await apiFetch(path)
    const data = await response.json().catch(() => null)
    if (!response.ok || !data?.[key])
      return { error: data?.message ?? fallback }
    return data
  } catch {
    return { error: "Could not reach the server. Please try again." }
  }
}

export async function getMyOrders(query: ListQuery) {
  return getData<BuyerOrdersResult>(
    `/orders/my${toQueryString(query)}`,
    "orders",
    "Could not load your orders."
  )
}

export async function getMyOrder(id: string) {
  return getData<{ order: BuyerOrderDetail }>(
    `/orders/my/${encodeURIComponent(id)}`,
    "order",
    "Could not load the order."
  )
}

export async function getSellerSales(query: ListQuery) {
  return getData<SellerSalesResult>(
    `/seller/sales${toQueryString(query)}`,
    "items",
    "Could not load your sales."
  )
}

export async function getSellerEarnings(query: ListQuery) {
  return getData<SellerEarningsResult>(
    `/seller/earnings${toQueryString(query)}`,
    "statements",
    "Could not load your earnings."
  )
}

export async function getAdminOrders(query: ListQuery) {
  return getData<AdminOrdersResult>(
    `/admin/orders${toQueryString(query)}`,
    "orders",
    "Could not load orders."
  )
}

export async function getAdminOrder(id: string) {
  return getData<{ order: AdminOrderDetail }>(
    `/admin/orders/${encodeURIComponent(id)}`,
    "order",
    "Could not load the order."
  )
}

export async function getAdminPayments(query: ListQuery) {
  return getData<AdminPaymentsResult>(
    `/admin/payments${toQueryString(query)}`,
    "payments",
    "Could not load payments."
  )
}

export async function getAdminPayment(id: string) {
  return getData<{ payment: AdminPaymentDetail }>(
    `/admin/payments/${encodeURIComponent(id)}`,
    "payment",
    "Could not load the payment."
  )
}
