"use client"

import { useState } from "react"
import { Trash2Icon } from "lucide-react"
import { toast } from "react-toastify"

import { cn } from "@/lib/utils"

const MIN_REASON = 10
const MAX_REASON = 300

const quickReasons = [
  "Spam or advertising",
  "Offensive language",
  "Not about the product",
  "Contains personal information",
]

/** Asks for the moderation reason (10-300 characters) before a review is removed. */
export function RemoveReviewPanel({
  reviewerName,
  onCancel,
}: {
  reviewerName: string
  onCancel: () => void
}) {
  const [reason, setReason] = useState("")
  const length = reason.trim().length
  const valid = length >= MIN_REASON

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!valid) return
    toast.info("Removing reviews will be available soon.")
    onCancel()
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label={`Remove the review by ${reviewerName}`}
      className="rounded-2xl border border-red-200 bg-red-50/70 p-4 sm:p-5"
    >
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-red-600 ring-1 ring-red-200">
          <Trash2Icon aria-hidden="true" className="size-5" />
        </span>
        <div>
          <h3 className="font-display text-lg font-extrabold text-red-700">
            Remove review?
          </h3>
          <p className="text-[15px] text-brand-midnight">
            The review by {reviewerName} disappears from the product page. The
            reason is saved for the audit trail. This cannot be undone.
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2" aria-label="Common reasons">
        {quickReasons.map((quick) => (
          <button
            key={quick}
            type="button"
            onClick={() => setReason(quick)}
            className={cn(
              "rounded-full border bg-white px-3.5 py-1.5 text-sm font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-red-400",
              reason === quick
                ? "border-red-400 text-red-700"
                : "border-brand-border text-brand-midnight hover:bg-brand-porcelain"
            )}
          >
            {quick}
          </button>
        ))}
      </div>

      <label
        htmlFor="removal-reason"
        className="mt-4 block text-[15px] font-bold text-brand-midnight"
      >
        Moderation reason <span className="text-red-600">(required)</span>
      </label>
      <textarea
        id="removal-reason"
        value={reason}
        onChange={(event) => setReason(event.target.value)}
        maxLength={MAX_REASON}
        rows={3}
        placeholder="Explain which rule this review breaks."
        className="mt-2 w-full resize-y rounded-xl border border-brand-border bg-white px-4 py-3 text-base text-brand-midnight outline-none placeholder:text-brand-steel focus-visible:border-red-400 focus-visible:ring-3 focus-visible:ring-red-300/40"
      />
      <p className="mt-1.5 flex justify-between text-sm text-brand-steel">
        <span>
          {valid
            ? "The reviewer can see this reason."
            : `At least ${MIN_REASON} characters`}
        </span>
        <span className="tabular-nums">
          {reason.length}/{MAX_REASON}
        </span>
      </p>

      <div className="mt-4 flex flex-wrap justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="h-11 rounded-xl border border-brand-border bg-white px-5 text-base font-semibold text-brand-midnight transition-colors hover:bg-brand-porcelain"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={!valid}
          className="inline-flex h-11 items-center gap-2 rounded-xl bg-red-600 px-5 text-base font-bold text-white transition-colors outline-none hover:bg-red-700 focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-red-300"
        >
          <Trash2Icon aria-hidden="true" className="size-4.5" />
          Remove review
        </button>
      </div>
    </form>
  )
}
