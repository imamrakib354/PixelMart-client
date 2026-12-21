import { CheckIcon, ClockIcon, XIcon } from "lucide-react"

import { orderActivity, type DemoOrder } from "../../../_lib/demo-orders"
import { formatDate, formatTime } from "@/lib/format"
import { cn } from "@/lib/utils"

const dotClass = {
  done: "bg-brand-teal text-white",
  waiting: "bg-amber-100 text-amber-700 ring-2 ring-amber-300",
  failed: "bg-red-100 text-red-600 ring-2 ring-red-300",
  upcoming:
    "border-2 border-dashed border-brand-border bg-white text-transparent",
} as const

/** What happened to an order, from the moment it was placed until it was completed or cancelled. */
export function OrderActivity({ order }: { order: DemoOrder }) {
  const steps = orderActivity(order)

  return (
    <ol aria-label="Order activity" className="space-y-0">
      {steps.map((step, index) => {
        const Icon =
          step.state === "failed"
            ? XIcon
            : step.state === "waiting"
              ? ClockIcon
              : CheckIcon
        const last = index === steps.length - 1
        return (
          <li key={step.label} className="relative flex gap-3.5 pb-5 last:pb-0">
            {!last && (
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-8 bottom-0 left-[15px] w-0.5",
                  steps[index + 1].state === "upcoming"
                    ? "border-l-2 border-dashed border-brand-border"
                    : "bg-brand-teal/40"
                )}
              />
            )}
            <span
              aria-hidden="true"
              className={cn(
                "z-10 flex size-8 shrink-0 items-center justify-center rounded-full",
                dotClass[step.state]
              )}
            >
              <Icon className="size-4" strokeWidth={2.75} />
            </span>
            <div className="min-w-0 pt-0.5">
              <p
                className={cn(
                  "font-bold",
                  step.state === "upcoming"
                    ? "text-brand-steel"
                    : "text-brand-midnight"
                )}
              >
                {step.label}
              </p>
              <p className="text-sm text-brand-steel">
                {step.at
                  ? `${formatDate(step.at)}, ${formatTime(step.at)}`
                  : step.state === "waiting"
                    ? "Waiting for SSLCommerz"
                    : "After payment is verified"}
                {step.note && ` · ${step.note}`}
              </p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
