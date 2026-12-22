"use client"

import { useState } from "react"
import { MessageSquareWarningIcon, PencilLineIcon, XIcon } from "lucide-react"
import { toast } from "react-toastify"

import { ProductThumb } from "../../../_components/product-thumb"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import type { SellerProduct } from "@/lib/types/productTypes"
import { cn } from "@/lib/utils"

/** "View reason" button that opens the admin's feedback for a rejected product. */
export function RejectionReasonButton({
  product,
  className,
  children = "View reason",
}: {
  product: SellerProduct
  className?: string
  children?: React.ReactNode
}) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          "rounded-sm text-sm font-semibold text-red-600 underline underline-offset-4 outline-none hover:text-red-700 focus-visible:ring-2 focus-visible:ring-red-400",
          className
        )}
      >
        {children}
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          showCloseButton={false}
          className="max-h-[calc(100dvh-2rem)] gap-5 overflow-y-auto bg-white p-6 sm:max-w-[540px]"
        >
          <DialogClose
            aria-label="Close"
            className="absolute top-5 right-5 inline-flex size-9 items-center justify-center rounded-lg text-brand-midnight transition-colors hover:bg-brand-porcelain"
          >
            <XIcon aria-hidden="true" className="size-6" />
          </DialogClose>

          <DialogHeader className="gap-3">
            <div className="flex items-center gap-4 pr-10">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                <MessageSquareWarningIcon
                  aria-hidden="true"
                  className="size-6"
                />
              </span>
              <DialogTitle className="font-display text-2xl leading-tight font-extrabold text-brand-midnight">
                Why it was rejected
              </DialogTitle>
            </div>
            <DialogDescription className="text-base text-brand-steel">
              An admin reviewed this product and asked for a change.
            </DialogDescription>
          </DialogHeader>

          <div className="flex items-center gap-4 rounded-xl border border-brand-border bg-brand-porcelain/60 p-3">
            <ProductThumb src={product.thumbnailUrl} />
            <div className="min-w-0">
              <p className="truncate font-bold text-brand-midnight">
                {product.name}
              </p>
              <p className="text-[15px] text-brand-steel">
                {product.categoryName}
              </p>
            </div>
          </div>

          <blockquote className="rounded-r-xl border-l-4 border-red-400 bg-red-50 px-4 py-3.5">
            <p className="text-sm font-bold tracking-wide text-red-700 uppercase">
              Admin feedback
            </p>
            <p className="mt-1.5 text-base leading-relaxed break-words text-brand-midnight">
              {product.rejectionReason}
            </p>
          </blockquote>

          <p className="text-[15px] text-brand-steel">
            Fix the issue and resubmit. The product goes back to Pending until
            an admin approves it again.
          </p>

          <div className="flex flex-wrap justify-end gap-3">
            <DialogClose className="h-11 rounded-xl border border-brand-border bg-white px-5 text-base font-semibold text-brand-midnight hover:bg-brand-porcelain">
              Close
            </DialogClose>
            <button
              type="button"
              onClick={() => toast.info("Editing will be available soon.")}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-brand-teal px-5 text-base font-semibold text-white hover:bg-brand-teal-hover"
            >
              <PencilLineIcon aria-hidden="true" className="size-5" />
              Edit and resubmit
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
