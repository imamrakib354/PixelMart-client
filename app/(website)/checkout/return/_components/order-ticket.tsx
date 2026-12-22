import Link from "next/link"
import { RotateCwIcon } from "lucide-react"

import { CopyButton } from "./copy-button"
import type { ResultState, Tone } from "../_lib/result-states"
import { DownloadButton } from "@/components/product/download-button"
import { ProductThumbnail } from "@/components/product/product-thumbnail"
import { formatBdt, formatDate } from "@/lib/format"
import type { Gateway, PaymentInfo } from "@/lib/types/paymentTypes"
import { cn } from "@/lib/utils"

const pillTones: Record<Tone, string> = {
  success: "bg-emerald-50 text-emerald-700",
  danger: "bg-red-50 text-red-700",
  warning: "bg-amber-50 text-amber-800",
  info: "bg-brand-tint text-brand-teal-hover",
  neutral: "bg-slate-100 text-slate-700",
}

const gateways: Record<Gateway, { name: string; mark: string; badge: string }> =
  {
    stripe: { name: "Stripe", mark: "S", badge: "bg-[#635bff]" },
    sslcommerz: { name: "SSLCommerz", mark: "SSL", badge: "bg-[#1d4f91]" },
  }

const actionClass =
  "inline-flex h-12 w-full shrink-0 items-center justify-center gap-2.5 rounded-xl bg-brand-teal px-6 font-bold text-white shadow-[0_10px_22px_-10px_rgb(0_124_121/0.8)] transition-colors outline-none hover:bg-brand-teal-hover focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 sm:w-auto"

/** A half circle cut into each side of the card, like a torn ticket. */
function Perforation() {
  return (
    <div aria-hidden="true" className="relative h-6">
      <span className="absolute top-0 -left-3 size-6 rounded-full border border-brand-border bg-brand-porcelain" />
      <span className="absolute inset-x-6 top-1/2 border-t-2 border-dashed border-brand-border" />
      <span className="absolute top-0 -right-3 size-6 rounded-full border border-brand-border bg-brand-porcelain" />
    </div>
  )
}

function Row({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-8 items-center justify-between gap-4">
      <dt className="text-brand-steel">{label}</dt>
      <dd className="flex min-w-0 items-center justify-end gap-1.5 font-semibold text-brand-midnight tabular-nums">
        {children}
      </dd>
    </div>
  )
}

/** A long reference shortened in the middle; the copy button keeps the full value. */
function Reference({ value, label }: { value: string; label: string }) {
  return (
    <>
      <span title={value} className="truncate">
        {value.slice(0, 8)}…{value.slice(-4)}
      </span>
      <CopyButton value={value} label={label} />
    </>
  )
}

/** The order as a ticket: what was bought, how it was paid and what it cost. */
export function OrderTicket({
  payment,
  state,
  retryHref,
}: {
  payment: PaymentInfo
  state: ResultState
  /** Set when a new attempt is possible (failed, cancelled, expired). */
  retryHref: string | null
}) {
  const paid = payment.status === "paid"
  const gateway = gateways[payment.gateway]
  const single = payment.items.length === 1

  const retry = retryHref && (
    <Link href={retryHref} className={actionClass}>
      <RotateCwIcon aria-hidden="true" className="size-5" />
      Retry payment
    </Link>
  )

  return (
    <section
      aria-labelledby="ticket-heading"
      className="rounded-2xl border border-brand-border bg-white shadow-[0_22px_45px_-30px_rgb(16_37_53/0.45)] motion-safe:animate-in motion-safe:duration-700 motion-safe:fade-in motion-safe:slide-in-from-bottom-4"
    >
      <div className="px-5 pt-5 pb-3 sm:px-8 sm:pt-6">
        <div className="flex items-center justify-between gap-3 border-b border-brand-border pb-4">
          <h2
            id="ticket-heading"
            className="font-display text-2xl font-extrabold text-brand-midnight"
          >
            {paid ? "Your purchase" : "Your order"}
          </h2>
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-bold",
              pillTones[state.tone]
            )}
          >
            <state.icon aria-hidden="true" className="size-4" />
            {state.label}
          </span>
        </div>

        <ul className="divide-y divide-brand-border">
          {payment.items.map((item) => (
            <li
              key={item.productId}
              className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center"
            >
              <div className="flex min-w-0 flex-1 items-center gap-4 sm:gap-5">
                <ProductThumbnail
                  image={{ url: item.thumbnailUrl }}
                  alt=""
                  sizes="160px"
                  className="relative h-20 w-28 shrink-0 rounded-xl sm:h-24 sm:w-40"
                />
                <div className="min-w-0">
                  <Link
                    href={`/products/${item.productId}`}
                    className="font-display text-xl font-extrabold text-brand-midnight underline-offset-4 outline-none hover:underline focus-visible:underline"
                  >
                    {item.name}
                  </Link>
                  <p className="text-sm text-brand-steel">
                    {item.fileType.toUpperCase()} · Digital download
                    {!single && ` · ${formatBdt(item.sellingPricePaisa)}`}
                  </p>
                </div>
              </div>
              {paid ? (
                <DownloadButton
                  productId={item.productId}
                  name={item.name}
                  fileType={item.fileType}
                  label="Download file"
                  className={actionClass}
                />
              ) : (
                single && retry
              )}
            </li>
          ))}
        </ul>
        {!paid && !single && retry && (
          <div className="flex justify-end pb-3">{retry}</div>
        )}
      </div>

      <Perforation />

      <div className="grid gap-6 px-5 pt-3 pb-6 sm:px-8 md:grid-cols-2 md:gap-0 md:divide-x md:divide-brand-border">
        <div className="md:pr-8">
          <h3 className="mb-2 font-display text-lg font-extrabold text-brand-midnight">
            Payment details
          </h3>
          <dl className="space-y-1 text-[15px]">
            <Row label="Order ID">
              <Reference value={payment.orderId} label="Order ID" />
            </Row>
            <Row label="Transaction">
              <Reference
                value={payment.transactionId}
                label="Transaction reference"
              />
            </Row>
            <Row label="Payment method">
              <span
                aria-hidden="true"
                className={cn(
                  "flex h-6 min-w-6 items-center justify-center rounded-md px-1 text-[10px] font-extrabold text-white",
                  gateway.badge
                )}
              >
                {gateway.mark}
              </span>
              {gateway.name}
            </Row>
            <Row label={paid ? "Paid on" : "Attempted on"}>
              {formatDate(payment.date)}
            </Row>
          </dl>
        </div>

        <div className="md:pl-8">
          <h3 className="mb-2 font-display text-lg font-extrabold text-brand-midnight">
            Order summary
          </h3>
          <dl className="space-y-1 text-[15px]">
            <Row label="Subtotal">{formatBdt(payment.subtotalPaisa)}</Row>
            {payment.discountPaisa > 0 && (
              <Row label="Discount">
                <span className="text-emerald-700">
                  −{formatBdt(payment.discountPaisa)}
                </span>
              </Row>
            )}
            <div className="flex items-baseline justify-between gap-4 border-t border-brand-border pt-3">
              <dt className="font-display text-lg font-extrabold text-brand-midnight">
                {paid ? "Total paid" : "Order total"}
              </dt>
              <dd className="font-display text-3xl font-extrabold tracking-tight text-brand-midnight tabular-nums">
                {formatBdt(payment.amountPaisa)}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
