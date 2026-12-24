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

const headingClass = "font-display text-lg font-extrabold text-foreground"

const dots = {
  done: { icon: CheckIcon, className: "bg-primary text-primary-foreground" },
  waiting: { icon: ClockIcon, className: "bg-warning-surface text-warning" },
  failed: { icon: XIcon, className: "bg-destructive-surface-hover text-destructive" },
  upcoming: {
    icon: null,
    className: "border-2 border-dashed border-border bg-card",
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
            step.state === "done" ? "bg-primary" : "bg-border"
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
              ? "text-muted-foreground"
              : "text-foreground"
          )}
        >
          {step.label}
        </p>
        {step.note && (
          <p className="text-sm text-muted-foreground tabular-nums">{step.note}</p>
        )}
      </div>
      {step.at && (
        <time
          dateTime={step.at}
          className="shrink-0 pt-1 text-sm text-muted-foreground tabular-nums"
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
          ? "text-muted-foreground"
          : ok
            ? "text-success"
            : "text-destructive-strong"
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
      <p className="text-[15px] text-muted-foreground">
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
    <div className="divide-y divide-border [&>*]:py-4 [&>*:first-child]:pt-0 [&>*:last-child]:pb-0">
      <ul className="space-y-2.5">
        {order.items.map((line) => (
          <li key={line.productId} className="flex items-center gap-3">
            <ProductThumb src={line.thumbnailUrl} className="h-14 w-[88px]" />
            <p className="min-w-0 flex-1 text-[15px] font-bold text-foreground">
              {line.name}
            </p>
            <p className="text-[15px] font-semibold text-foreground tabular-nums">
              {formatBdt(line.sellingPricePaisa)}
            </p>
          </li>
        ))}
      </ul>

      <p className="flex items-baseline justify-between">
        <span className="text-lg font-bold text-foreground">Total</span>
        <span className="font-display text-2xl font-extrabold text-foreground">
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
        <dl className="grid grid-cols-2 gap-x-4 gap-y-3 rounded-xl bg-surface/70 p-4">
          {gatewayFacts.map((fact) => (
            <div key={fact.label} className="min-w-0">
              <dt className="text-sm text-muted-foreground">{fact.label}</dt>
              <dd className="text-[15px] font-semibold break-all text-foreground">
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
    <div className="divide-y divide-border px-5 py-5 [&>*]:py-4 [&>*:first-child]:pt-0 [&>*:last-child]:pb-0">
      <div>
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-2xl font-extrabold text-foreground">
            Payment details
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close payment details"
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors outline-none hover:bg-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          >
            <XIcon aria-hidden="true" className="size-5" />
          </button>
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">
          <PaymentStatusPill status={payment.status} />
          <span
            aria-hidden="true"
            className="h-5 border-l border-border"
          />
          <span className="flex items-center gap-1 font-bold text-foreground tabular-nums">
            {payment.transactionId}
            <CopyButton value={payment.transactionId} label="Transaction ID" />
          </span>
        </div>

        <div className="mt-3 flex flex-wrap items-start gap-x-5 gap-y-3 text-[15px]">
          <p className="flex items-center gap-2 text-foreground">
            <CalendarDaysIcon
              aria-hidden="true"
              className="size-5 text-muted-foreground"
            />
            {formatDate(payment.createdAt)}
          </p>
          <div className="flex min-w-0 items-start gap-2">
            <UserRoundIcon
              aria-hidden="true"
              className="mt-0.5 size-5 shrink-0 text-muted-foreground"
            />
            <p className="min-w-0">
              <span className="block font-bold text-foreground">
                {payment.buyer.name}
              </span>
              <span className="block text-sm break-all text-muted-foreground">
                {payment.buyer.email}
              </span>
            </p>
          </div>
        </div>

        <p className="mt-3 flex items-center gap-1 text-sm text-muted-foreground">
          Order {shortOrderId(payment.orderId)}
          <CopyButton value={payment.orderId} label="Order ID" />
        </p>

        {payment.status === "review" && (
          <p className="mt-3 flex items-start gap-2.5 rounded-xl bg-highlight-surface px-3.5 py-2.5 text-sm text-highlight">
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
        <p role="alert" className="text-destructive">
          {result.error}
        </p>
      ) : (
        <Audit payment={result.payment} />
      )}
    </div>
  )
}
