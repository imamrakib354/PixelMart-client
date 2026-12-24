import { InfoIcon } from "lucide-react"

/** Review notice and the submit button (disabled while the product is being submitted). */
export function AddProductFooter({ submitting }: { submitting: boolean }) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-warning-border bg-warning-surface/50 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
      <p className="flex items-center gap-3 text-[15px] text-warning-strong">
        <InfoIcon
          aria-hidden="true"
          className="size-6 shrink-0 text-warning"
        />
        Your product will be reviewed before publishing.
      </p>
      <button
        type="submit"
        disabled={submitting}
        className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-8 text-base font-semibold text-primary-foreground transition-colors duration-150 outline-none hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:bg-primary-active disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? "Submitting..." : "Submit for approval"}
      </button>
    </div>
  )
}
