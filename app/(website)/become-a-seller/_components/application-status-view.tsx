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
      <span
        className={cn(
          base,
          "border-primary bg-primary text-primary-foreground"
        )}
      >
        <CheckIcon aria-hidden="true" className="size-4" />
      </span>
    )
  }
  if (state === "current") {
    return (
      <span
        className={cn(base, "border-warning bg-warning-surface text-warning")}
      >
        <ClockIcon aria-hidden="true" className="size-4" />
      </span>
    )
  }
  if (state === "failed") {
    return (
      <span
        className={cn(
          base,
          "border-destructive bg-destructive-surface text-destructive-strong"
        )}
      >
        <XIcon aria-hidden="true" className="size-4" />
      </span>
    )
  }
  return <span className={cn(base, "border-border bg-card")} />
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
      <Reveal className="rounded-2xl border border-border bg-card p-6 text-center shadow-[0_24px_48px_-24px_rgb(var(--shadow-ink)/0.28)] sm:p-10">
        <span
          className={cn(
            "mx-auto flex size-20 items-center justify-center rounded-full",
            rejected
              ? "bg-destructive-surface text-destructive-strong"
              : "bg-warning-surface text-warning"
          )}
        >
          {rejected ? (
            <XIcon aria-hidden="true" className="size-10" />
          ) : (
            <ClockIcon aria-hidden="true" className="size-10" />
          )}
        </span>

        <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          {rejected ? "Application not approved" : "Application under review."}
        </h1>
        <div className="mt-4">
          <SellerStatusBadge status={application.status} />
        </div>
        <p className="mx-auto mt-4 max-w-[32rem] text-base text-muted-foreground">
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
                      ? "bg-border"
                      : step.state === "failed"
                        ? "bg-destructive-border"
                        : "bg-primary"
                  )}
                />
              )}
              <span className="relative">
                <StepDot state={step.state} />
              </span>
              <span
                className={cn(
                  step.state === "current" && "text-warning",
                  step.state === "failed" && "text-destructive-strong",
                  step.state === "done" && "text-foreground",
                  step.state === "todo" && "text-muted-foreground"
                )}
              >
                {step.label}
              </span>
            </li>
          ))}
        </ol>

        <dl className="mt-8 grid gap-4 rounded-xl bg-surface p-4 text-left sm:grid-cols-2 sm:divide-x sm:divide-border sm:p-5">
          <div className="flex items-center gap-3 sm:px-2">
            <StoreIcon
              aria-hidden="true"
              className="size-6 shrink-0 text-primary"
            />
            <div className="min-w-0">
              <dt className="text-sm text-muted-foreground">Store name</dt>
              <dd className="truncate text-base font-bold text-foreground">
                {application.storeName}
              </dd>
            </div>
          </div>
          <div className="flex items-center gap-3 sm:px-6">
            <CalendarDaysIcon
              aria-hidden="true"
              className="size-6 shrink-0 text-primary"
            />
            <div>
              <dt className="text-sm text-muted-foreground">Submitted date</dt>
              <dd className="text-base font-bold text-foreground">
                {formatDate(application.createdAt)}
              </dd>
            </div>
          </div>
        </dl>

        <MotionLink
          href="/products"
          pressScale={0.98}
          className="mt-8 inline-flex h-12 items-center justify-center rounded-lg border-[1.5px] border-primary bg-card px-8 text-base font-semibold text-foreground transition-colors duration-150 outline-none hover:bg-accent hover:text-primary-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Explore Products
        </MotionLink>
      </Reveal>
    </div>
  )
}
