"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "react-toastify"
import {
  CalendarCheckIcon,
  CalendarDaysIcon,
  CheckIcon,
  CircleAlertIcon,
  ExternalLinkIcon,
  LayersIcon,
  LinkIcon,
  MailIcon,
  StoreIcon,
  XIcon,
} from "lucide-react"

import { ApplicationStatusPill } from "./application-status-pill"
import { AdminAvatar } from "../../_components/admin-avatar"
import { cardClass } from "../../../_components/dashboard-styles"
import { ConfirmDialog } from "../../../_components/confirm-dialog"
import { Textarea } from "@/components/ui/textarea"
import { updateSellerApplicationStatus } from "@/lib/actions/admin"
import { formatDate } from "@/lib/format"
import type { AdminSellerApplication } from "@/lib/types/adminTypes"

/** Review panel for the selected application. Approve / Reject show only while it is pending. */
export function ApplicationReviewPanel({
  application,
}: {
  application: AdminSellerApplication | null
}) {
  const router = useRouter()
  const [dialog, setDialog] = useState<"approve" | "reject" | null>(null)
  const [reason, setReason] = useState("")
  const [busy, setBusy] = useState(false)

  if (!application) {
    return (
      <aside
        aria-label="Application review"
        className={`${cardClass} flex flex-col p-5 sm:p-6`}
      >
        <h2 className="font-display text-2xl font-extrabold text-foreground">
          Application review
        </h2>
        <p className="mt-4 border-t border-border pt-5 text-muted-foreground">
          No application selected.
        </p>
      </aside>
    )
  }

  async function handleConfirm() {
    if (!application || !dialog) return
    if (dialog === "reject" && !reason.trim()) {
      toast.error("Enter a rejection reason.")
      return
    }

    setBusy(true)
    try {
      const result =
        dialog === "approve"
          ? await updateSellerApplicationStatus(application.id, "approved")
          : await updateSellerApplicationStatus(
              application.id,
              "rejected",
              reason.trim()
            )

      if (result.error !== undefined) {
        toast.error(result.error)
      } else {
        toast.success(result.message)
        router.refresh()
      }
    } finally {
      setBusy(false)
      setDialog(null)
    }
  }

  const details = [
    { label: "Store name", value: application.storeName, icon: StoreIcon },
    {
      label: "Description",
      value: application.storeDescription,
      icon: LayersIcon,
    },
    { label: "Contact email", value: application.contactEmail, icon: MailIcon },
    { label: "Contact phone", value: application.contactPhone, icon: LinkIcon },
    {
      label: "Submitted",
      value: formatDate(application.createdAt),
      icon: CalendarDaysIcon,
    },
  ]
  if (application.reviewedAt) {
    details.push({
      label: "Reviewed",
      value: formatDate(application.reviewedAt),
      icon: CalendarCheckIcon,
    })
  }

  return (
    <aside
      aria-label="Application review"
      className={`${cardClass} flex flex-col p-5 sm:p-6`}
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-2xl font-extrabold text-foreground">
          Application review
        </h2>
        <ApplicationStatusPill status={application.status} />
      </div>

      <div className="mt-4 flex items-center gap-4 border-t border-border pt-5">
        <AdminAvatar
          name={application.applicantName}
          image={application.applicantImage}
          className="size-16 text-2xl"
        />
        <div className="min-w-0">
          <p className="font-display text-xl font-extrabold text-foreground">
            {application.applicantName}
          </p>
          <p className="truncate text-base text-muted-foreground">
            {application.applicantEmail}
          </p>
        </div>
      </div>

      <dl className="mt-5 mb-6 space-y-4 text-base text-foreground">
        {details.map(({ label, value, icon: Icon }) => (
          <div key={label} className="flex items-start gap-3">
            <Icon
              aria-hidden="true"
              className="mt-0.5 size-5 shrink-0 text-muted-foreground"
            />
            <dt className="w-32 shrink-0">{label}</dt>
            <dd className="min-w-0 font-medium break-words">{value}</dd>
          </div>
        ))}
        <div className="flex items-start gap-3">
          <ExternalLinkIcon
            aria-hidden="true"
            className="mt-0.5 size-5 shrink-0 text-muted-foreground"
          />
          <dt className="w-32 shrink-0">Portfolio</dt>
          <dd className="min-w-0 break-words">
            {application.portfolioUrl ? (
              <a
                href={application.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary underline underline-offset-4"
              >
                {application.portfolioUrl.replace(/^https?:\/\//, "")}
              </a>
            ) : (
              <span className="text-muted-foreground">Not provided</span>
            )}
          </dd>
        </div>
      </dl>

      {application.status === "rejected" && application.rejectionReason && (
        <div className="mb-6 flex gap-3 rounded-lg border border-destructive-border bg-destructive-surface/60 p-4 text-destructive-strong">
          <CircleAlertIcon
            aria-hidden="true"
            className="mt-0.5 size-5 shrink-0"
          />
          <div>
            <p className="font-semibold">Rejection reason</p>
            <p className="mt-1 break-words">{application.rejectionReason}</p>
          </div>
        </div>
      )}

      {application.status === "pending" && (
        <div className="mt-auto grid grid-cols-2 gap-3 border-t border-border pt-5">
          <button
            type="button"
            disabled={busy}
            onClick={() => {
              setReason("")
              setDialog("reject")
            }}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-destructive-border bg-card text-base font-semibold text-destructive transition-colors hover:bg-destructive-surface disabled:opacity-60"
          >
            <XIcon aria-hidden="true" className="size-5" />
            Reject
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => setDialog("approve")}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary text-base font-semibold text-primary-foreground transition-colors hover:bg-primary-hover disabled:opacity-60"
          >
            <CheckIcon aria-hidden="true" className="size-5" />
            Approve seller
          </button>
        </div>
      )}

      <ConfirmDialog
        open={dialog === "approve"}
        title="Approve this seller?"
        description={`${application.applicantName}'s role will change to Seller and they can start adding products.`}
        confirmLabel="Approve seller"
        busy={busy}
        onConfirm={handleConfirm}
        onCancel={() => setDialog(null)}
      />
      <ConfirmDialog
        open={dialog === "reject"}
        title="Reject this application?"
        description={`Tell ${application.applicantName} why the application was rejected. Their role stays Buyer.`}
        confirmLabel="Reject application"
        danger
        busy={busy}
        onConfirm={handleConfirm}
        onCancel={() => setDialog(null)}
      >
        <label className="block">
          <span className="text-sm font-semibold text-foreground">
            Rejection reason
          </span>
          <Textarea
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            maxLength={500}
            rows={4}
            placeholder="For example: Portfolio requires more information"
            className="mt-2 border-border bg-card text-base text-foreground"
          />
        </label>
      </ConfirmDialog>
    </aside>
  )
}
