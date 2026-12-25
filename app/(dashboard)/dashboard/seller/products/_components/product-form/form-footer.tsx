import { InfoIcon } from "lucide-react"

import { DialogClose } from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

/** Review notice and the submit button. The edit dialog also gets a Cancel button. */
export function FormFooter({
  submitting,
  editing,
}: {
  submitting: boolean
  editing: boolean
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 border-warning-border bg-warning-surface/50 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6",
        editing ? "border-t" : "rounded-2xl border"
      )}
    >
      <p className="flex items-center gap-3 text-[15px] text-warning-strong">
        <InfoIcon aria-hidden="true" className="size-6 shrink-0 text-warning" />
        {editing
          ? "After saving, the product is Pending until an admin approves it again."
          : "Your product will be reviewed before publishing."}
      </p>
      <div className="flex shrink-0 gap-3">
        {editing && (
          <DialogClose
            disabled={submitting}
            className="h-12 rounded-lg border border-border bg-card px-6 text-base font-semibold text-foreground transition-colors outline-none hover:bg-hover focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60"
          >
            Cancel
          </DialogClose>
        )}
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-8 text-base font-semibold whitespace-nowrap text-primary-foreground transition-colors duration-150 outline-none hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:bg-primary-active disabled:cursor-not-allowed disabled:opacity-60 max-sm:flex-1 max-sm:px-4"
        >
          {submitting
            ? "Saving..."
            : editing
              ? "Save and resubmit"
              : "Submit for approval"}
        </button>
      </div>
    </div>
  )
}
