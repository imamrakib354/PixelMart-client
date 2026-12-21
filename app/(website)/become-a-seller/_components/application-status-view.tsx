import {
  CalendarDaysIcon,
  CheckIcon,
  ClockIcon,
  StoreIcon,
  XIcon,
} from "lucide-react"

import { SellerStatusBadge } from "./seller-status-badge"
import { MotionLink } from "@/components/shared/motion-link"
import { Reveal } from "@/components/shared/reveal"
import type { SellerApplication } from "@/lib/types/sellerTypes"
import { cn } from "@/lib/utils"

type StepState = "done" | "current" | "todo" | "failed"

function StepDot({ state }: { state: StepState }) {
  const base = "flex size-8 items-center justify-center rounded-full border-2"
  if (state === "done") {
    return (
      <span className={cn(base, "border-brand-teal bg-brand-teal text-white")}>
        <CheckIcon aria-hidden="true" className="size-4" />
      </span>
    )
  }
  if (state === "current") {
    return (
      <span
        className={cn(base, "border-amber-500 bg-amber-100 text-amber-700")}
      >
        <ClockIcon aria-hidden="true" className="size-4" />
      </span>
    )
  }
  if (state === "failed") {
    return (
      <span className={cn(base, "border-red-500 bg-red-50 text-red-600")}>
        <XIcon aria-hidden="true" className="size-4" />
      </span>
    )
  }
  return <span className={cn(base, "border-brand-border bg-white")} />
}

/** Dates come from the API as ISO strings; shown the same way on server and browser. */
function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "Asia/Dhaka",
  })
}

/**
 * States 3 and 3b: the same status card for a pending or rejected application.
 * The application form is not shown here, so a second application cannot be started.
 */
export function ApplicationStatusView({
  application,
}: {
  application: SellerApplication
}) {
  const rejected = application.status === "rejected"

  const steps: { label: string; state: StepState }[] = [
    { label: "Submitted", state: "done" },
    { label: "Under review", state: rejected ? "done" : "current" },
    {
      label: rejected ? "Not approved" : "Approval",
      state: rejected ? "failed" : "todo",
    },
  ]

  return (
    <div className="mx-auto w-full max-w-[760px] px-4 py-10 sm:px-6 lg:py-16">
      <Reveal className="rounded-2xl border border-brand-border bg-white p-6 text-center shadow-[0_24px_48px_-24px_rgb(16_37_53/0.28)] sm:p-10">
        <span
          className={cn(
            "mx-auto flex size-20 items-center justify-center rounded-full",
            rejected ? "bg-red-50 text-red-600" : "bg-amber-100 text-amber-600"
          )}
        >
          {rejected ? (
            <XIcon aria-hidden="true" className="size-10" />
          ) : (
            <ClockIcon aria-hidden="true" className="size-10" />
          )}
        </span>

        <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-brand-midnight sm:text-4xl">
          {rejected ? "Application not approved" : "Application under review."}
        </h1>
        <div className="mt-4">
          <SellerStatusBadge status={application.status} />
        </div>
        <p className="mx-auto mt-4 max-w-[32rem] text-base text-brand-steel">
          {rejected
            ? application.rejectionReason
              ? `Your seller application was reviewed and was not approved. Reason: ${application.rejectionReason}`
              : "Your seller application was reviewed and was not approved. No reason was recorded with this decision."
            : "Your seller application has been received and is waiting for an admin to review it. Check back on this page for the latest status."}
        </p>

        <ol className="mx-auto mt-8 grid max-w-[28rem] grid-cols-3 text-sm font-semibold">
          {steps.map((step, index) => (
            <li
              key={step.label}
              className="relative flex flex-col items-center gap-2"
            >
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-4 right-1/2 h-0.5 w-full -translate-y-1/2",
                    step.state === "todo"
                      ? "bg-brand-border"
                      : step.state === "failed"
                        ? "bg-red-300"
                        : "bg-brand-teal"
                  )}
                />
              )}
              <span className="relative">
                <StepDot state={step.state} />
              </span>
              <span
                className={cn(
                  step.state === "current" && "text-amber-700",
                  step.state === "failed" && "text-red-700",
                  step.state === "done" && "text-brand-midnight",
                  step.state === "todo" && "text-brand-steel"
                )}
              >
                {step.label}
              </span>
            </li>
          ))}
        </ol>

        <dl className="mt-8 grid gap-4 rounded-xl bg-brand-porcelain p-4 text-left sm:grid-cols-2 sm:divide-x sm:divide-brand-border sm:p-5">
          <div className="flex items-center gap-3 sm:px-2">
            <StoreIcon
              aria-hidden="true"
              className="size-6 shrink-0 text-brand-teal"
            />
            <div className="min-w-0">
              <dt className="text-sm text-brand-steel">Store name</dt>
              <dd className="truncate text-base font-bold text-brand-midnight">
                {application.storeName}
              </dd>
            </div>
          </div>
          <div className="flex items-center gap-3 sm:px-6">
            <CalendarDaysIcon
              aria-hidden="true"
              className="size-6 shrink-0 text-brand-teal"
            />
            <div>
              <dt className="text-sm text-brand-steel">Submitted date</dt>
              <dd className="text-base font-bold text-brand-midnight">
                {formatDate(application.createdAt)}
              </dd>
            </div>
          </div>
        </dl>

        <MotionLink
          href="/products"
          pressScale={0.98}
          className="mt-8 inline-flex h-12 items-center justify-center rounded-lg border-[1.5px] border-brand-teal bg-white px-8 text-base font-semibold text-brand-midnight transition-colors duration-150 outline-none hover:bg-brand-tint hover:text-brand-teal-hover focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
        >
          Explore Products
        </MotionLink>
      </Reveal>
    </div>
  )
}
