import { LockIcon } from "lucide-react"

import { OrderActivity } from "./order-activity"
import { CopyButton } from "../../../_components/copy-button"
import { PaymentStatusPill } from "../../../_components/payment-status-pill"
import { ProductThumb } from "../../../_components/product-thumb"
import { orderActivity } from "../../../_lib/order-activity"
import { gatewayLabels, shortOrderId } from "../../../_lib/order-status"
import { formatBdt, formatDate, formatTime } from "@/lib/format"
import type { AdminOrderDetail } from "@/lib/types/orderTypes"

/** The opened order: what was bought, what happened to it and how it was paid. Read only. */
export function OrderDetails({ order }: { order: AdminOrderDetail }) {
  const { payment } = order

  return (
    <div className="@container rounded-2xl border border-border bg-card shadow-[0_8px_24px_-18px_rgb(var(--shadow-ink)/0.35)]">
      <div className="grid @2xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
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
                className="flex items-center gap-4 py-3.5 first:pt-1"
              >
                <ProductThumb
                  src={line.thumbnailUrl}
                  className="h-[60px] w-[84px]"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-foreground">{line.name}</p>
                  <p className="text-[15px] text-muted-foreground">
                    Sold by {line.sellerName} · {line.fileType.toUpperCase()}
                  </p>
                </div>
                <p className="text-right font-bold text-foreground tabular-nums">
                  {formatBdt(line.sellingPricePaisa)}
                  {line.pricePaisa > line.sellingPricePaisa && (
                    <s className="block text-sm font-normal text-muted-foreground">
                      {formatBdt(line.pricePaisa)}
                    </s>
                  )}
                </p>
              </li>
            ))}
          </ul>
          {order.discountPaisa > 0 && (
            <dl className="space-y-1 border-t border-border pt-3 text-[15px]">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Subtotal</dt>
                <dd className="tabular-nums">
                  {formatBdt(order.subtotalPaisa)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Discount</dt>
                <dd className="tabular-nums">
                  −{formatBdt(order.discountPaisa)}
                </dd>
              </div>
            </dl>
          )}
          <p className="flex items-baseline justify-between border-t border-border pt-3.5">
            <span className="font-bold text-foreground">Order total</span>
            <span className="font-display text-2xl font-extrabold text-foreground">
              {formatBdt(order.totalPaisa)}
            </span>
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-xl bg-surface/70 px-4 py-3 text-[15px]">
            <PaymentStatusPill status={order.paymentStatus} />
            {payment ? (
              <span className="text-muted-foreground">
                {gatewayLabels[payment.gateway]} ·{" "}
                <span className="font-semibold break-all text-foreground tabular-nums">
                  {payment.transactionId}
                </span>
                {payment.verifiedAt &&
                  ` · verified ${formatDate(payment.verifiedAt)}, ${formatTime(payment.verifiedAt)}`}
              </span>
            ) : (
              <span className="text-muted-foreground">No payment was started.</span>
            )}
          </div>
        </section>

        <section
          aria-label="Order activity"
          className="border-t border-border bg-surface/50 p-4 sm:p-5 @2xl:border-t-0"
        >
          <h3 className="mb-4 font-display text-lg font-extrabold text-foreground">
            Order activity
          </h3>
          <OrderActivity steps={orderActivity(order, payment)} />
          <p className="mt-5 flex items-start gap-2.5 border-t border-border pt-4 text-sm text-muted-foreground">
            <LockIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            Orders are read only. An order becomes paid only when the payment
            gateway verifies the payment, never by an admin.
          </p>
        </section>
      </div>
    </div>
  )
}
