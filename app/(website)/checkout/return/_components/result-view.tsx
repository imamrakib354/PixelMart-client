import Link from "next/link"
import {
  ArrowRightIcon,
  CreditCardIcon,
  RefreshCwIcon,
  ShoppingBagIcon,
} from "lucide-react"

import { OrderTicket } from "./order-ticket"
import { StatusHero } from "./status-hero"
import { resultStates, unavailableState } from "../_lib/result-states"
import { Container } from "@/components/shared/container"
import type { Gateway, PaymentInfo } from "@/lib/types/paymentTypes"
import type { ActionResult } from "@/lib/types/productTypes"

const buttonClass =
  "inline-flex h-12 items-center justify-center gap-2.5 rounded-xl px-6 font-bold outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
const primaryClass = `${buttonClass} bg-brand-teal text-white hover:bg-brand-teal-hover`
const secondaryClass = `${buttonClass} border border-brand-border bg-white text-brand-midnight hover:bg-brand-tint`
const linkClass = `${buttonClass} text-brand-teal hover:text-brand-teal-hover hover:underline`

/** Everything the buyer sees for one payment result: badge, order ticket and next steps. */
export function ResultView({
  transactionId,
  payment,
  cancelAction,
}: {
  transactionId: string
  payment: ActionResult<PaymentInfo>
  /** Closes an open Stripe page. */
  cancelAction: () => Promise<void>
}) {
  const info = payment.error === undefined ? payment : null
  const status = info?.status ?? null
  const state =
    payment.error !== undefined
      ? unavailableState(payment.error)
      : resultStates[payment.status]

  // A closed attempt can be paid again: the same products, with either gateway.
  const canRetry =
    status === "failed" || status === "cancelled" || status === "expired"
  const checkoutHref = (gateway: Gateway) =>
    `/checkout?ids=${info?.items.map((item) => item.productId).join(",")}&gateway=${gateway}`

  return (
    <div className="overflow-hidden bg-brand-porcelain">
      <Container className="max-w-4xl space-y-7 py-10 lg:py-14">
        <StatusHero
          state={state}
          celebrate={status === "paid"}
          waiting={status === "pending"}
        />

        {info && (
          <OrderTicket
            payment={info}
            state={state}
            retryHref={canRetry ? checkoutHref(info.gateway) : null}
          />
        )}

        <div className="flex flex-wrap items-center justify-center gap-3">
          {(status === "pending" || status === null) && (
            <form action="/checkout/return">
              <input type="hidden" name="payment" value={transactionId} />
              <button type="submit" className={primaryClass}>
                <RefreshCwIcon aria-hidden="true" className="size-5" />
                Check again
              </button>
            </form>
          )}
          {info?.status === "pending" && info.gateway === "stripe" && (
            <form action={cancelAction}>
              <button type="submit" className={secondaryClass}>
                Cancel payment
              </button>
            </form>
          )}
          {status === "paid" && (
            <Link href="/dashboard/buyer/purchases" className={secondaryClass}>
              <ShoppingBagIcon aria-hidden="true" className="size-5" />
              My purchases
            </Link>
          )}
          {info && canRetry && (
            <Link
              href={checkoutHref(
                info.gateway === "stripe" ? "sslcommerz" : "stripe"
              )}
              className={secondaryClass}
            >
              <CreditCardIcon aria-hidden="true" className="size-5" />
              Change payment method
            </Link>
          )}
          <Link href="/products" className={linkClass}>
            Explore products
            <ArrowRightIcon aria-hidden="true" className="size-5" />
          </Link>
        </div>
      </Container>
    </div>
  )
}
