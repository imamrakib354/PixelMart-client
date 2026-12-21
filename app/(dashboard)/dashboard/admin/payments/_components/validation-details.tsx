"use client"

import {
  BadgeCheckIcon,
  CheckCircle2Icon,
  CircleAlertIcon,
  ClockIcon,
  LockIcon,
  RefreshCwIcon,
  XCircleIcon,
} from "lucide-react"
import { toast } from "react-toastify"

import { CopyButton } from "../../../_components/copy-button"
import { PaymentStatusPill } from "../../../_components/payment-status-pill"
import { orderTotal, type DemoOrder } from "../../../_lib/demo-orders"
import { formatBdt, formatDate, formatTime } from "@/lib/format"
import { cn } from "@/lib/utils"

const banners = {
  paid: {
    icon: BadgeCheckIcon,
    title: "Verified by SSLCommerz",
    text: "The gateway confirmed this payment and the amount matches the order.",
    className: "bg-emerald-50 text-emerald-800",
  },
  pending: {
    icon: ClockIcon,
    title: "Waiting for validation",
    text: "SSLCommerz has not confirmed this payment yet. The order stays in Processing.",
    className: "bg-amber-50 text-amber-900",
  },
  failed: {
    icon: XCircleIcon,
    title: "Validation failed",
    text: "SSLCommerz refused or the buyer abandoned this payment. The order was cancelled.",
    className: "bg-red-50 text-red-800",
  },
} as const

function Row({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-2.5 text-[15px]">
      <dt className="text-brand-steel">{label}</dt>
      <dd className="flex items-center gap-1 text-right font-semibold text-brand-midnight">
        {children}
      </dd>
    </div>
  )
}

function Check({ ok, label }: { ok: boolean | null; label: string }) {
  const Icon = ok === null ? ClockIcon : ok ? CheckCircle2Icon : CircleAlertIcon
  return (
    <li
      className={cn(
        "flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-[15px] font-semibold",
        ok === null
          ? "bg-brand-porcelain text-brand-steel"
          : ok
            ? "bg-emerald-50 text-emerald-800"
            : "bg-red-50 text-red-700"
      )}
    >
      <Icon aria-hidden="true" className="size-5 shrink-0" />
      {label}
      {ok === null && <span className="ml-auto font-normal">Not checked</span>}
    </li>
  )
}

/** What SSLCommerz answered for one payment, for support and auditing. Only non-sensitive fields. */
export function ValidationDetails({ order }: { order: DemoOrder }) {
  const { payment } = order
  const banner = banners[payment.status]
  const total = orderTotal(order)
  const amountMatches =
    payment.gatewayAmountPaisa === null
      ? null
      : payment.gatewayAmountPaisa === total

  return (
    <div className="flex flex-1 flex-col gap-5 overflow-y-auto px-5 pb-6">
      <div
        className={cn(
          "flex items-start gap-3 rounded-2xl p-4",
          banner.className
        )}
      >
        <banner.icon aria-hidden="true" className="mt-0.5 size-6 shrink-0" />
        <div>
          <p className="font-display text-lg font-extrabold">{banner.title}</p>
          <p className="text-[15px]">{banner.text}</p>
        </div>
      </div>

      {payment.needsReview && (
        <p className="flex items-start gap-2.5 rounded-xl bg-violet-50 px-4 py-3 text-[15px] text-violet-900">
          <CircleAlertIcon
            aria-hidden="true"
            className="mt-0.5 size-5 shrink-0"
          />
          <span>
            <strong>Needs review.</strong> {payment.needsReview}
          </span>
        </p>
      )}

      <dl className="divide-y divide-brand-border">
        <Row label="Transaction ID">
          <span className="tabular-nums">{payment.transactionId}</span>
          <CopyButton value={payment.transactionId} label="Transaction ID" />
        </Row>
        <Row label="Order ID">{order.id}</Row>
        <Row label="Buyer">{order.buyer.name}</Row>
        <Row label="Status">
          <PaymentStatusPill status={payment.status} />
        </Row>
        <Row label="Gateway response">{payment.gatewayResponse}</Row>
        <Row label="Validation date">
          {payment.validatedAt
            ? `${formatDate(payment.validatedAt)}, ${formatTime(payment.validatedAt)}`
            : "Not validated yet"}
        </Row>
        <Row label="Payment method">{payment.method ?? "Unknown"}</Row>
        <Row label="Risk level">{payment.risk ?? "Not checked"}</Row>
        <Row label="Order total">{formatBdt(total)}</Row>
        <Row label="Gateway amount">
          {payment.gatewayAmountPaisa === null
            ? "Not reported"
            : formatBdt(payment.gatewayAmountPaisa)}
        </Row>
        <Row label="Currency">{payment.currency}</Row>
      </dl>

      <section aria-label="Validation checks">
        <h3 className="mb-2.5 font-display text-lg font-extrabold text-brand-midnight">
          Checks
        </h3>
        <ul className="space-y-2">
          <Check
            ok={amountMatches}
            label={
              amountMatches === null
                ? "Amount check"
                : amountMatches
                  ? "Amount matches"
                  : "Amount does not match"
            }
          />
          <Check
            ok={payment.orderIdMatches}
            label={
              payment.orderIdMatches === null
                ? "Order ID check"
                : payment.orderIdMatches
                  ? "Order ID matches"
                  : "Order ID does not match"
            }
          />
        </ul>
      </section>

      <section aria-label="Re-verify" className="space-y-2.5">
        <button
          type="button"
          disabled={payment.status === "paid"}
          onClick={() => toast.info("Re-verifying will be available soon.")}
          className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-xl border border-brand-teal bg-white text-base font-bold text-brand-teal-hover transition-colors outline-none hover:bg-brand-tint focus-visible:ring-2 focus-visible:ring-brand-teal disabled:cursor-not-allowed disabled:border-brand-border disabled:text-brand-steel disabled:hover:bg-white"
        >
          <RefreshCwIcon aria-hidden="true" className="size-5" />
          Re-verify with gateway
        </button>
        <p className="text-sm text-brand-steel">
          {payment.status === "paid"
            ? "This payment is already verified, so there is nothing to re-check."
            : "Re-verification asks SSLCommerz for the latest status. It never marks a payment paid by itself."}
        </p>
      </section>

      <p className="flex items-start gap-2.5 rounded-xl bg-brand-porcelain px-4 py-3 text-sm text-brand-steel">
        <LockIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
        Card numbers, store passwords and raw gateway responses are never saved
        or shown here.
      </p>
    </div>
  )
}
