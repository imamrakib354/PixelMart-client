"use client"

import { XIcon } from "lucide-react"

import { ProductForm } from "./product-form/product-form"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"
import type { Category, SellerProduct } from "@/lib/types/productTypes"

/** The product form in a dialog, filled with the saved product. */
export function EditProductDialog({
  product,
  categories,
  open,
  onOpenChange,
}: {
  product: SellerProduct
  categories: Category[]
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  return (
    // A click beside the dialog does not close it, so typed changes are not lost.
    <Dialog open={open} onOpenChange={onOpenChange} disablePointerDismissal>
      <DialogContent
        showCloseButton={false}
        className="flex max-h-[calc(100dvh-2rem)] flex-col gap-0 overflow-hidden rounded-3xl bg-background p-0 text-foreground sm:max-w-[1120px]"
      >
        <div className="border-b border-border bg-popover p-4 pr-16 sm:px-6 sm:py-5">
          <DialogTitle className="font-display text-2xl leading-tight font-extrabold tracking-tight">
            Edit product
          </DialogTitle>
          <DialogDescription className="mt-1 text-base text-muted-foreground">
            {product.rejectionReason ? (
              <>
                <strong className="text-destructive-strong">
                  Admin feedback:
                </strong>{" "}
                {product.rejectionReason}
              </>
            ) : (
              "Change what you need and save."
            )}
          </DialogDescription>
        </div>

        <ProductForm
          categories={categories}
          product={product}
          onSaved={() => onOpenChange(false)}
        />

        <DialogClose
          aria-label="Close"
          className="absolute top-4 right-4 inline-flex size-10 items-center justify-center rounded-xl text-foreground transition-colors outline-none hover:bg-hover focus-visible:ring-2 focus-visible:ring-ring"
        >
          <XIcon aria-hidden="true" className="size-5" />
        </DialogClose>
      </DialogContent>
    </Dialog>
  )
}
