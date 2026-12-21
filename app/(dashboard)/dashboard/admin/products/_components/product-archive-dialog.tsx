"use client"

import { useState } from "react"
import { ArchiveIcon, InfoIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import type { SampleProduct } from "../_lib/sample-products"
import { ProductSummary } from "./product-summary"

const MAX_LENGTH = 500

// Sample text so the design preview matches the reference; the real form starts empty.
const SAMPLE_REASON =
  "The download is missing the dashboard shown in the preview. Please add it to the ZIP and resubmit."

/** Archive popup with the archive reason box (design only, nothing is sent yet). */
export function ProductArchiveDialog({
  product,
  open,
  onOpenChange,
}: {
  product: SampleProduct
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const [reason, setReason] = useState(SAMPLE_REASON)

  function handleOpenChange(isOpen: boolean) {
    onOpenChange(isOpen)
    if (!isOpen) setReason(SAMPLE_REASON)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="max-h-[calc(100dvh-2rem)] gap-5 overflow-y-auto bg-white p-6 sm:max-w-[640px]"
      >
        <DialogClose
          aria-label="Close"
          className="absolute top-5 right-5 inline-flex size-9 items-center justify-center rounded-lg text-brand-midnight transition-colors hover:bg-brand-porcelain"
        >
          <XIcon aria-hidden="true" className="size-6" />
        </DialogClose>

        <DialogHeader className="gap-3">
          <div className="flex items-center gap-4 pr-10">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-tint text-brand-teal">
              <ArchiveIcon aria-hidden="true" className="size-6" />
            </span>
            <DialogTitle className="font-display text-2xl leading-tight font-extrabold text-brand-midnight">
              Archive product
            </DialogTitle>
          </div>
          <DialogDescription className="text-base text-brand-steel">
            This hides the product from new buyers. Existing buyers keep their
            downloads.
          </DialogDescription>
        </DialogHeader>

        <ProductSummary product={product} />

        <div>
          <label
            htmlFor="archive-reason"
            className="block text-base font-bold text-brand-midnight"
          >
            Archive reason <span className="text-red-600">*</span>
          </label>
          <Textarea
            id="archive-reason"
            value={reason}
            maxLength={MAX_LENGTH}
            onChange={(event) => setReason(event.target.value)}
            placeholder="Explain why this product is being archived..."
            className="mt-2 min-h-[120px] resize-y border-2 border-brand-teal bg-white px-4 py-3 text-base text-brand-midnight placeholder:text-brand-steel focus-visible:ring-brand-teal/20 md:text-base dark:bg-white"
          />
          <div className="mt-2 flex items-center justify-between gap-3 text-[15px] text-brand-steel">
            <p>The seller will see this reason in My Products.</p>
            <p className="shrink-0">
              {reason.length} / {MAX_LENGTH}
            </p>
          </div>
        </div>

        <p className="flex items-center gap-3 rounded-lg bg-brand-tint px-4 py-3 text-base text-brand-midnight">
          <InfoIcon
            aria-hidden="true"
            className="size-5 shrink-0 text-brand-teal"
          />
          After making changes, the seller can resubmit for review.
        </p>

        <DialogFooter className="mx-0 mb-0 gap-3 border-brand-border bg-white p-0 pt-5">
          <Button
            type="button"
            variant="outline"
            onClick={() => handleOpenChange(false)}
            className="h-11 border-brand-border bg-white px-6 text-base text-brand-midnight hover:bg-brand-porcelain dark:border-brand-border dark:bg-white dark:hover:bg-brand-porcelain"
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={() => handleOpenChange(false)}
            className="h-11 gap-2 bg-brand-teal px-6 text-base font-semibold text-white hover:bg-brand-teal-hover"
          >
            <ArchiveIcon aria-hidden="true" className="size-5" />
            Archive product
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
