"use client"

import Link from "next/link"
import { InfoIcon, LockIcon } from "lucide-react"

import { CopyButton } from "../../../_components/copy-button"
import { PaymentStatusPill } from "../../../_components/payment-status-pill"
import { ProductThumb } from "../../../_components/product-thumb"
import { gatewayLabels, shortOrderId } from "../../../_lib/order-status"
import { DownloadButton } from "@/components/product/download-button"
import { formatBdt, formatDate, formatTime } from "@/lib/format"
import type { BuyerOrderDetail } from "@/lib/types/orderTypes"
import { cn } from "@/lib/utils"

/** What the buyer sees when an order is opened: the products with downloads, and the transaction. */
export function PurchaseDetails({ order }: { order: BuyerOrderDetail }) {
  const { payment } = order
  // Only a verified payment unlocks anything.
  const unlocked = order.paymentStatus === "paid"
  const gateway = payment ? gatewayLabels[payment.gateway] : "the gateway"
  const date = payment?.verifiedAt ?? order.paidAt ?? order.createdAt

  return (
    <div className="@container rounded-2xl border border-border bg-card shadow-[0_8px_24px_-18px_rgb(var(--shadow-ink)/0.35)]">
      <div className="grid @2xl:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <section
          aria-label="Purchased products"
          className="p-4 sm:p-5 @2xl:border-r @2xl:border-border"
        >
          <h3 className="font-display text-lg font-extrabold text-foreground">
            Purchased products
          </h3>
          <p className="flex items-center gap-1 text-sm text-muted-foreground">
            Order {shortOrderId(order.id)}
            <CopyButton value={order.id} label="Order ID" />
          </p>
          <ul className="mt-2 divide-y divide-border">
            {order.items.map((line) => (
              <li
                key={line.productId}
                className="flex items-center gap-4 py-3.5 first:pt-1 last:pb-1"
              >
                <ProductThumb
                  src={line.thumbnailUrl}
                  className="h-[60px] w-[84px]"
                />
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/products/${line.productId}`}
                    className="font-bold text-foreground underline-offset-4 outline-none hover:underline focus-visible:underline"
                  >
                    {line.name}
                  </Link>
                  <p className="text-[15px] text-muted-foreground">
                    {line.fileType.toUpperCase()} ·{" "}
                    {formatBdt(line.sellingPricePaisa)}
                  </p>
                </div>
                {unlocked ? (
                  <DownloadButton
                    productId={line.productId}
                    name={line.name}
                    fileType={line.fileType}
                    className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground transition-colors outline-none hover:bg-primary hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-ring"
                  />
                ) : (
                  <button
                    type="button"
                    disabled
                    aria-label={`${line.name} is locked until the payment is verified`}
                    className="inline-flex size-11 shrink-0 cursor-not-allowed items-center justify-center rounded-full bg-surface text-muted-foreground"
                  >
                    <LockIcon aria-hidden="true" className="size-5" />
                  </button>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-label="Transaction details"
          className="border-t border-border bg-surface/50 p-4 sm:p-5 @2xl:border-t-0"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-lg font-extrabold text-foreground">
              Transaction details
            </h3>
            <PaymentStatusPill status={order.paymentStatus} />
          </div>
          <dl className="mt-3 space-y-2.5 text-[15px]">
            {payment && (
              <>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Payment gateway</dt>
                  <dd className="font-medium text-foreground">{gateway}</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-muted-foreground">Transaction ID</dt>
                  <dd className="flex min-w-0 items-center gap-1 font-medium text-foreground">
                    <span className="break-all tabular-nums">
                      {payment.transactionId}
                    </span>
                    <CopyButton
                      value={payment.transactionId}
                      label="Transaction ID"
                    />
                  </dd>
                </div>
              </>
            )}
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">
                {unlocked ? "Paid on" : "Order placed"}
              </dt>
              <dd className="font-medium text-foreground">
                {formatDate(date)}, {formatTime(date)}
              </dd>
            </div>
            {order.discountPaisa > 0 && (
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Discount</dt>
                <dd className="font-medium text-foreground">
                  −{formatBdt(order.discountPaisa)}
                </dd>
              </div>
            )}
            <div className="flex items-baseline justify-between gap-4 border-t border-border pt-3">
              <dt className="font-bold text-foreground">
                {unlocked ? "Total paid" : "Order total"}
              </dt>
              <dd className="font-display text-2xl font-extrabold text-foreground">
                {formatBdt(order.totalPaisa)}
              </dd>
            </div>
          </dl>

          {!unlocked && (
            <p
              className={cn(
                "mt-4 flex items-start gap-2.5 rounded-xl px-3.5 py-3 text-[15px]",
                order.paymentStatus === "pending" ||
                  order.paymentStatus === "review"
                  ? "bg-warning-surface/50 text-warning-strong"
                  : "bg-destructive-surface text-destructive-strong"
              )}
            >
              <InfoIcon aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
              {order.paymentStatus === "pending"
                ? `Downloads unlock as soon as ${gateway} verifies your payment.`
                : order.paymentStatus === "review"
                  ? "This payment is being checked. Nothing is unlocked until it is confirmed."
                  : "The payment was not completed, so nothing was bought. You can buy the product again from its page."}
            </p>
          )}
        </section>
      </div>
    </div>
  )
}
