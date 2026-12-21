"use client"

import Link from "next/link"
import {
  CheckIcon,
  DownloadIcon,
  InfoIcon,
  LockIcon,
  StarIcon,
} from "lucide-react"
import { toast } from "react-toastify"

import { CopyButton } from "../../../_components/copy-button"
import { PaymentStatusPill } from "../../../_components/payment-status-pill"
import { ProductThumb } from "../../../_components/product-thumb"
import { findDemoProduct } from "../../../_lib/demo-catalog"
import { orderTotal, type DemoOrder } from "../../../_lib/demo-orders"
import { buyerReviews, reviewableProductIds } from "../../../_lib/demo-reviews"
import { formatBdt, formatDate, formatTime } from "@/lib/format"
import { cn } from "@/lib/utils"

/** What the buyer sees when an order is opened: the products with downloads, and the transaction. */
export function PurchaseDetails({ order }: { order: DemoOrder }) {
  const { payment } = order
  const unlocked = payment.status === "paid"

  return (
    <div className="@container rounded-2xl border border-brand-border bg-white shadow-[0_8px_24px_-18px_rgb(16_37_53/0.35)]">
      <div className="grid @2xl:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <section
          aria-label="Purchased products"
          className="p-4 sm:p-5 @2xl:border-r @2xl:border-brand-border"
        >
          <h3 className="font-display text-lg font-extrabold text-brand-midnight">
            Purchased products
          </h3>
          <ul className="mt-3 divide-y divide-brand-border">
            {order.items.map((line) => {
              const product = findDemoProduct(line.productId)
              const canReview =
                unlocked && reviewableProductIds.includes(product.id)
              const reviewed =
                unlocked &&
                buyerReviews.some((review) => review.productId === product.id)
              return (
                <li
                  key={product.id}
                  className="flex items-center gap-4 py-3.5 first:pt-1 last:pb-1"
                >
                  <ProductThumb
                    src={product.image}
                    className="h-[60px] w-[84px]"
                  />
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/products/${product.id}`}
                      className="font-bold text-brand-midnight underline-offset-4 outline-none hover:underline focus-visible:underline"
                    >
                      {product.name}
                    </Link>
                    <p className="text-[15px] text-brand-steel">
                      {product.fileType.toUpperCase()} ·{" "}
                      {formatBdt(line.pricePaisa)}
                    </p>
                    {canReview && (
                      <Link
                        href="/dashboard/buyer/reviews"
                        className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-teal-hover underline-offset-4 hover:underline"
                      >
                        <StarIcon aria-hidden="true" className="size-4" />
                        Write a review
                      </Link>
                    )}
                    {reviewed && (
                      <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
                        <CheckIcon aria-hidden="true" className="size-4" />
                        Reviewed
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    disabled={!unlocked}
                    onClick={() =>
                      toast.info("Downloads will be available soon.")
                    }
                    aria-label={
                      unlocked
                        ? `Download ${product.name}`
                        : `${product.name} is locked until the payment is verified`
                    }
                    className={cn(
                      "inline-flex size-11 shrink-0 items-center justify-center rounded-full transition-colors outline-none focus-visible:ring-2 focus-visible:ring-brand-teal",
                      unlocked
                        ? "bg-brand-tint text-brand-teal-hover hover:bg-brand-teal hover:text-white"
                        : "cursor-not-allowed bg-brand-porcelain text-brand-steel"
                    )}
                  >
                    {unlocked ? (
                      <DownloadIcon aria-hidden="true" className="size-5" />
                    ) : (
                      <LockIcon aria-hidden="true" className="size-5" />
                    )}
                  </button>
                </li>
              )
            })}
          </ul>
        </section>

        <section
          aria-label="Transaction details"
          className="border-t border-brand-border bg-brand-porcelain/50 p-4 sm:p-5 @2xl:border-t-0"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-lg font-extrabold text-brand-midnight">
              Transaction details
            </h3>
            <PaymentStatusPill status={payment.status} />
          </div>
          <dl className="mt-3 space-y-2.5 text-[15px]">
            <div className="flex justify-between gap-4">
              <dt className="text-brand-steel">Payment gateway</dt>
              <dd className="font-medium text-brand-midnight">
                {payment.gateway}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-brand-steel">Transaction ID</dt>
              <dd className="flex items-center gap-1 font-medium text-brand-midnight">
                <span className="tabular-nums">{payment.transactionId}</span>
                <CopyButton
                  value={payment.transactionId}
                  label="Transaction ID"
                />
              </dd>
            </div>
            {payment.method && (
              <div className="flex justify-between gap-4">
                <dt className="text-brand-steel">Paid with</dt>
                <dd className="font-medium text-brand-midnight">
                  {payment.method}
                </dd>
              </div>
            )}
            <div className="flex justify-between gap-4">
              <dt className="text-brand-steel">
                {unlocked ? "Paid on" : "Order placed"}
              </dt>
              <dd className="font-medium text-brand-midnight">
                {formatDate(payment.validatedAt ?? order.placedAt)},{" "}
                {formatTime(payment.validatedAt ?? order.placedAt)}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 border-t border-brand-border pt-3">
              <dt className="font-bold text-brand-midnight">
                {unlocked ? "Total paid" : "Order total"}
              </dt>
              <dd className="font-display text-2xl font-extrabold text-brand-midnight">
                {formatBdt(orderTotal(order))}
              </dd>
            </div>
          </dl>

          {payment.status === "pending" && (
            <p className="mt-4 flex items-start gap-2.5 rounded-xl bg-amber-50 px-3.5 py-3 text-[15px] text-amber-900">
              <InfoIcon aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
              Downloads unlock as soon as SSLCommerz verifies your payment. This
              usually takes a minute or two.
            </p>
          )}
          {payment.status === "failed" && (
            <p className="mt-4 flex items-start gap-2.5 rounded-xl bg-red-50 px-3.5 py-3 text-[15px] text-red-800">
              <InfoIcon aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
              The payment was not completed, so nothing was bought. You can buy
              the product again from its page.
            </p>
          )}
        </section>
      </div>
    </div>
  )
}
