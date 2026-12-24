import { CheckIcon, ClockIcon, XIcon } from "lucide-react"

import type { ActivityStep } from "../../../_lib/order-activity"
import { formatDate, formatTime } from "@/lib/format"
import { cn } from "@/lib/utils"

const dotClass = {
  done: "bg-primary text-primary-foreground",
  waiting: "bg-warning-surface text-warning ring-2 ring-warning-border",
  failed: "bg-destructive-surface-hover text-destructive ring-2 ring-destructive-border",
  upcoming:
    "border-2 border-dashed border-border bg-card text-transparent",
} as const

/** What happened to an order, from the moment it was placed until it was completed or cancelled. */
export function OrderActivity({ steps }: { steps: ActivityStep[] }) {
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
                    ? "border-l-2 border-dashed border-border"
                    : "bg-primary/40"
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
                    ? "text-muted-foreground"
                    : "text-foreground"
                )}
              >
                {step.label}
              </p>
              <p className="text-sm text-muted-foreground">
                {step.at
                  ? `${formatDate(step.at)}, ${formatTime(step.at)}`
                  : step.state === "waiting"
                    ? "Waiting for the gateway"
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
