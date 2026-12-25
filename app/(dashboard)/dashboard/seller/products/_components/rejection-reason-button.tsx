"use client"

import { useState } from "react"
import { MessageSquareWarningIcon, PencilLineIcon, XIcon } from "lucide-react"

import { EditProductDialog } from "./edit-product-dialog"
import { ProductThumb } from "../../../_components/product-thumb"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import type { Category, SellerProduct } from "@/lib/types/productTypes"
import { cn } from "@/lib/utils"

/** "View reason" button that opens the admin's feedback for a rejected product. */
export function RejectionReasonButton({
  product,
  categories,
  className,
  children = "View reason",
}: {
  product: SellerProduct
  categories: Category[]
  className?: string
  children?: React.ReactNode
}) {
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          "rounded-sm text-sm font-semibold text-destructive underline underline-offset-4 outline-none hover:text-destructive-strong focus-visible:ring-2 focus-visible:ring-destructive",
          className
        )}
      >
        {children}
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          showCloseButton={false}
          className="max-h-[calc(100dvh-2rem)] gap-5 overflow-y-auto bg-popover p-6 sm:max-w-[540px]"
        >
          <DialogClose
            aria-label="Close"
            className="absolute top-5 right-5 inline-flex size-9 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-hover"
          >
            <XIcon aria-hidden="true" className="size-6" />
          </DialogClose>

          <DialogHeader className="gap-3">
            <div className="flex items-center gap-4 pr-10">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-destructive-surface text-destructive">
                <MessageSquareWarningIcon
                  aria-hidden="true"
                  className="size-6"
                />
              </span>
              <DialogTitle className="font-display text-2xl leading-tight font-extrabold text-foreground">
                Why it was rejected
              </DialogTitle>
            </div>
            <DialogDescription className="text-base text-muted-foreground">
              An admin reviewed this product and asked for a change.
            </DialogDescription>
          </DialogHeader>

          <div className="flex items-center gap-4 rounded-xl border border-border bg-surface/60 p-3">
            <ProductThumb src={product.thumbnailUrl} />
            <div className="min-w-0">
              <p className="truncate font-bold text-foreground">
                {product.name}
              </p>
              <p className="text-[15px] text-muted-foreground">
                {product.categoryName}
              </p>
            </div>
          </div>

          <blockquote className="rounded-r-xl border-l-4 border-destructive bg-destructive-surface px-4 py-3.5">
            <p className="text-sm font-bold tracking-wide text-destructive-strong uppercase">
              Admin feedback
            </p>
            <p className="mt-1.5 text-base leading-relaxed break-words text-foreground">
              {product.rejectionReason}
            </p>
          </blockquote>

          <p className="text-[15px] text-muted-foreground">
            Fix the issue and resubmit. The product goes back to Pending until
            an admin approves it again.
          </p>

          <div className="flex flex-wrap justify-end gap-3">
            <DialogClose className="h-11 rounded-lg border border-border bg-card px-5 text-base font-semibold text-foreground hover:bg-hover">
              Close
            </DialogClose>
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                setEditing(true)
              }}
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-base font-semibold text-primary-foreground hover:bg-primary-hover"
            >
              <PencilLineIcon aria-hidden="true" className="size-5" />
              Edit and resubmit
            </button>
          </div>
        </DialogContent>
      </Dialog>

      <EditProductDialog
        product={product}
        categories={categories}
        open={editing}
        onOpenChange={setEditing}
      />
    </>
  )
}
