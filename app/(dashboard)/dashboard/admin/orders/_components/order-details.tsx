import { LockIcon } from "lucide-react"

import { OrderActivity } from "./order-activity"
import { PaymentStatusPill } from "../../../_components/payment-status-pill"
import { ProductThumb } from "../../../_components/product-thumb"
import { findDemoProduct } from "../../../_lib/demo-catalog"
import { orderTotal, type DemoOrder } from "../../../_lib/demo-orders"
import { formatBdt } from "@/lib/format"

/** The opened order: what was bought, what happened to it and how it was paid. Read only. */
export function OrderDetails({ order }: { order: DemoOrder }) {
  const { payment } = order

  return (
    <div className="@container rounded-2xl border border-brand-border bg-white shadow-[0_8px_24px_-18px_rgb(16_37_53/0.35)]">
      <div className="grid @2xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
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
              return (
                <li
                  key={product.id}
                  className="flex items-center gap-4 py-3.5 first:pt-1"
                >
                  <ProductThumb
                    src={product.image}
                    className="h-[60px] w-[84px]"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-brand-midnight">
                      {product.name}
                    </p>
                    <p className="text-[15px] text-brand-steel">
                      {product.category} · {product.fileType.toUpperCase()}
                    </p>
                  </div>
                  <p className="font-bold text-brand-midnight tabular-nums">
                    {formatBdt(line.pricePaisa)}
                  </p>
                </li>
              )
            })}
          </ul>
          <p className="flex items-baseline justify-between border-t border-brand-border pt-3.5">
            <span className="font-bold text-brand-midnight">Order total</span>
            <span className="font-display text-2xl font-extrabold text-brand-midnight">
              {formatBdt(orderTotal(order))}
            </span>
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-xl bg-brand-porcelain/70 px-4 py-3 text-[15px]">
            <PaymentStatusPill status={payment.status} />
            <span className="text-brand-steel">
              {payment.gateway} ·{" "}
              <span className="font-semibold text-brand-midnight tabular-nums">
                {payment.transactionId}
              </span>
            </span>
          </div>
        </section>

        <section
          aria-label="Order activity"
          className="border-t border-brand-border bg-brand-porcelain/50 p-4 sm:p-5 @2xl:border-t-0"
        >
          <h3 className="mb-4 font-display text-lg font-extrabold text-brand-midnight">
            Order activity
          </h3>
          <OrderActivity order={order} />
          <p className="mt-5 flex items-start gap-2.5 border-t border-brand-border pt-4 text-sm text-brand-steel">
            <LockIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            Orders are read only. An order becomes paid only when SSLCommerz
            validates the payment, never by an admin.
          </p>
        </section>
      </div>
    </div>
  )
}
