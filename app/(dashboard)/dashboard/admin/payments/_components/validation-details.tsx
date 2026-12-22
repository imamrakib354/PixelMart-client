"use client"

import {
  CalendarDaysIcon,
  CheckCircle2Icon,
  CheckIcon,
  CircleAlertIcon,
  ClockIcon,
  UserRoundIcon,
  XIcon,
} from "lucide-react"

import { CopyButton } from "../../../_components/copy-button"
import { PaymentStatusPill } from "../../../_components/payment-status-pill"
import { ProductThumb } from "../../../_components/product-thumb"
import { orderActivity, type ActivityStep } from "../../../_lib/order-activity"
import { gatewayLabels, shortOrderId } from "../../../_lib/order-status"
import { Skeleton } from "@/components/ui/skeleton"
import { formatBdt, formatDate, formatTime } from "@/lib/format"
import type { AdminPayment, AdminPaymentDetail } from "@/lib/types/orderTypes"
import type { ActionResult } from "@/lib/types/productTypes"
import { cn } from "@/lib/utils"

const headingClass = "font-display text-lg font-extrabold text-brand-midnight"

const dots = {
  done: { icon: CheckIcon, className: "bg-brand-teal text-white" },
  waiting: { icon: ClockIcon, className: "bg-amber-100 text-amber-700" },
  failed: { icon: XIcon, className: "bg-red-100 text-red-600" },
  upcoming: {
    icon: null,
    className: "border-2 border-dashed border-brand-border bg-white",
  },
} as const

/** One line of the timeline: a dot, what happened and when. */
function Step({ step, last }: { step: ActivityStep; last: boolean }) {
  const { icon: Icon, className } = dots[step.state]
  return (
    <li className="relative flex gap-3 pb-5 last:pb-0">
      {!last && (
        <span
          aria-hidden="true"
          className={cn(
            "absolute top-7 bottom-0 left-[13px] w-0.5",
            step.state === "done" ? "bg-brand-teal" : "bg-brand-border"
          )}
        />
      )}
      <span
        aria-hidden="true"
        className={cn(
          "z-10 flex size-7 shrink-0 items-center justify-center rounded-full",
          className
        )}
      >
        {Icon && <Icon className="size-4" strokeWidth={3} />}
      </span>
      <div className="min-w-0 flex-1 pt-0.5">
        <p
          className={cn(
            "text-[15px] font-semibold",
            step.state === "upcoming"
              ? "text-brand-steel"
              : "text-brand-midnight"
          )}
        >
          {step.label}
        </p>
        {step.note && (
          <p className="text-sm text-brand-steel tabular-nums">{step.note}</p>
        )}
      </div>
      {step.at && (
        <time
          dateTime={step.at}
          className="shrink-0 pt-1 text-sm text-brand-steel tabular-nums"
        >
          {formatTime(step.at)}
        </time>
      )}
    </li>
  )
}

/** A yes / no / not checked yet result of comparing the gateway's answer with our order. */
function Check({ ok, label }: { ok: boolean | null; label: string }) {
  const Icon = ok === null ? ClockIcon : ok ? CheckCircle2Icon : CircleAlertIcon
  return (
    <li
      className={cn(
        "flex items-center gap-2 text-[15px] font-semibold",
        ok === null
          ? "text-brand-steel"
          : ok
            ? "text-emerald-700"
            : "text-red-700"
      )}
    >
      <Icon aria-hidden="true" className="size-4 shrink-0" />
      {label}
    </li>
  )
}

/** Products, activity and the gateway's answer: the part that loads when the card opens. */
function Audit({ payment }: { payment: AdminPaymentDetail }) {
  const { order } = payment
  if (!order) {
    return (
      <p className="text-[15px] text-brand-steel">
        The order of this payment was not found.
      </p>
    )
  }
  const steps = orderActivity(order, payment)
  const verified = payment.status === "paid" && Boolean(payment.verifiedAt)
  const amountMatches = payment.amountPaisa === order.totalPaisa

  const gatewayFacts = [
    { label: "Gateway", value: gatewayLabels[payment.gateway] },
    { label: "Response", value: payment.validationStatus ?? "Not checked yet" },
    { label: "Gateway reference", value: payment.providerReference ?? "None" },
    {
      label: "Validated on",
      value: payment.verifiedAt
        ? `${formatDate(payment.verifiedAt)}, ${formatTime(payment.verifiedAt)}`
        : "Not yet",
    },
    { label: "Amount", value: formatBdt(payment.amountPaisa) },
    { label: "Currency", value: payment.currency },
  ]

  return (
    <div className="divide-y divide-brand-border [&>*]:py-4 [&>*:first-child]:pt-0 [&>*:last-child]:pb-0">
      <ul className="space-y-2.5">
        {order.items.map((line) => (
          <li key={line.productId} className="flex items-center gap-3">
            <ProductThumb src={line.thumbnailUrl} className="h-14 w-[88px]" />
            <p className="min-w-0 flex-1 text-[15px] font-bold text-brand-midnight">
              {line.name}
            </p>
            <p className="text-[15px] font-semibold text-brand-midnight tabular-nums">
              {formatBdt(line.sellingPricePaisa)}
            </p>
          </li>
        ))}
      </ul>

      <p className="flex items-baseline justify-between">
        <span className="text-lg font-bold text-brand-midnight">Total</span>
        <span className="font-display text-2xl font-extrabold text-brand-midnight">
          {formatBdt(order.totalPaisa)}
        </span>
      </p>

      <section aria-label="Payment activity">
        <h3 className={cn(headingClass, "mb-3.5")}>Payment activity</h3>
        <ol>
          {steps.map((step, index) => (
            <Step
              key={step.label}
              step={step}
              last={index === steps.length - 1}
            />
          ))}
        </ol>
      </section>

      <section aria-label="Gateway check">
        <h3 className={cn(headingClass, "mb-3")}>Gateway check</h3>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-3 rounded-xl bg-brand-porcelain/70 p-4">
          {gatewayFacts.map((fact) => (
            <div key={fact.label} className="min-w-0">
              <dt className="text-sm text-brand-steel">{fact.label}</dt>
              <dd className="text-[15px] font-semibold break-all text-brand-midnight">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5">
          <Check
            ok={amountMatches}
            label={
              amountMatches
                ? "Amount matches the order"
                : "Amount does not match the order"
            }
          />
          <Check
            ok={verified ? true : null}
            label={verified ? "Verified with gateway" : "Not verified"}
          />
        </ul>
      </section>
    </div>
  )
}

/** Side card for one payment: buyer, products, what happened and what the gateway answered. */
export function ValidationDetails({
  payment,
  result,
  onClose,
}: {
  /** The row that was chosen, shown at once. */
  payment: AdminPayment
  /** Its full details, once loaded. */
  result?: ActionResult<{ payment: AdminPaymentDetail }>
  onClose: () => void
}) {
  return (
    <div className="divide-y divide-brand-border px-5 py-5 [&>*]:py-4 [&>*:first-child]:pt-0 [&>*:last-child]:pb-0">
      <div>
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-2xl font-extrabold text-brand-midnight">
            Payment details
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close payment details"
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-brand-steel transition-colors outline-none hover:bg-brand-porcelain hover:text-brand-midnight focus-visible:ring-2 focus-visible:ring-brand-teal"
          >
            <XIcon aria-hidden="true" className="size-5" />
          </button>
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">
          <PaymentStatusPill status={payment.status} />
          <span
            aria-hidden="true"
            className="h-5 border-l border-brand-border"
          />
          <span className="flex items-center gap-1 font-bold text-brand-midnight tabular-nums">
            {payment.transactionId}
            <CopyButton value={payment.transactionId} label="Transaction ID" />
          </span>
        </div>

        <div className="mt-3 flex flex-wrap items-start gap-x-5 gap-y-3 text-[15px]">
          <p className="flex items-center gap-2 text-brand-midnight">
            <CalendarDaysIcon
              aria-hidden="true"
              className="size-5 text-brand-steel"
            />
            {formatDate(payment.createdAt)}
          </p>
          <div className="flex min-w-0 items-start gap-2">
            <UserRoundIcon
              aria-hidden="true"
              className="mt-0.5 size-5 shrink-0 text-brand-steel"
            />
            <p className="min-w-0">
              <span className="block font-bold text-brand-midnight">
                {payment.buyer.name}
              </span>
              <span className="block text-sm break-all text-brand-steel">
                {payment.buyer.email}
              </span>
            </p>
          </div>
        </div>

        <p className="mt-3 flex items-center gap-1 text-sm text-brand-steel">
          Order {shortOrderId(payment.orderId)}
          <CopyButton value={payment.orderId} label="Order ID" />
        </p>

        {payment.status === "review" && (
          <p className="mt-3 flex items-start gap-2.5 rounded-xl bg-violet-50 px-3.5 py-2.5 text-sm text-violet-900">
            <CircleAlertIcon
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0"
            />
            <span>
              <strong>Needs review.</strong> The gateway&apos;s answer did not
              match this order, so nothing was unlocked.
            </span>
          </p>
        )}
      </div>

      {!result ? (
        <div role="status" aria-label="Loading the payment">
          <Skeleton className="h-64 w-full rounded-xl" />
        </div>
      ) : result.error !== undefined ? (
        <p role="alert" className="text-red-600">
          {result.error}
        </p>
      ) : (
        <Audit payment={result.payment} />
      )}
    </div>
  )
}
