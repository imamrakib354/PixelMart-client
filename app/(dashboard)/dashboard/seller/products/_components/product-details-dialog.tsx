"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowUpRightIcon, XIcon } from "lucide-react"

import { StatusPill } from "../../../_components/status-pill"
import { statusLabels, statusTones } from "../../../_lib/product-status"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"
import { formatBdt, formatDate, formatFileSize } from "@/lib/format"
import { skipImageOptimizer } from "@/lib/image"
import type { SellerProduct } from "@/lib/types/productTypes"

/** Everything about one of the seller's products, whatever its status. */
export function ProductDetailsDialog({
  product,
  open,
  onOpenChange,
}: {
  product: SellerProduct
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const images = [...new Set([product.thumbnailUrl, ...product.previewImages])]
  const reason = product.rejectionReason ?? product.archiveReason
  const details = [
    ["Category", product.categoryName],
    ["Regular price", formatBdt(product.pricePaisa)],
    [
      "Discount price",
      product.discountPricePaisa
        ? formatBdt(product.discountPricePaisa)
        : "None",
    ],
    [
      "File",
      `${product.fileType.toUpperCase()}, ${formatFileSize(product.fileSize)}`,
    ],
    ["Sales", String(product.totalSales)],
    [
      "Rating",
      product.totalReviews
        ? `${product.averageRating.toFixed(1)} (${product.totalReviews})`
        : "No reviews",
    ],
    ["Created", formatDate(product.createdAt)],
    ["Last updated", formatDate(product.updatedAt)],
  ]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="flex max-h-[calc(100dvh-2rem)] flex-col gap-0 overflow-hidden rounded-3xl bg-popover p-0 text-[15px] text-foreground sm:max-w-[760px]"
      >
        <div className="min-h-0 space-y-5 overflow-y-auto p-5 sm:p-6">
          <div className="pr-12">
            <StatusPill tone={statusTones[product.status]}>
              {statusLabels[product.status]}
            </StatusPill>
            <DialogTitle className="mt-2 font-display text-2xl leading-tight font-extrabold tracking-tight">
              {product.name}
            </DialogTitle>
            <DialogDescription className="mt-1 text-base text-muted-foreground">
              {product.shortDescription}
            </DialogDescription>
          </div>

          {reason && (
            <p className="rounded-xl bg-destructive-surface px-4 py-3 break-words">
              <strong className="text-destructive-strong">
                Admin feedback:
              </strong>{" "}
              {reason}
            </p>
          )}

          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {images.map((image, index) => (
              <li
                key={image}
                className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-surface"
              >
                <Image
                  src={image}
                  alt={`${product.name}: image ${index + 1}`}
                  fill
                  sizes="240px"
                  unoptimized={skipImageOptimizer(image)}
                  className="object-cover"
                />
              </li>
            ))}
          </ul>

          <dl className="grid grid-cols-2 gap-x-4 gap-y-3 rounded-xl bg-surface px-4 py-3 sm:grid-cols-4">
            {details.map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd className="font-bold">{value}</dd>
              </div>
            ))}
          </dl>

          <div>
            <h3 className="font-bold">Description</h3>
            <p className="mt-1 leading-relaxed break-words whitespace-pre-line text-foreground/85">
              {product.fullDescription}
            </p>
          </div>

          <ul aria-label="Tags" className="flex flex-wrap gap-2">
            {product.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-lg bg-accent px-3 py-1 text-sm font-medium"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex justify-end gap-3 border-t border-border px-5 py-4 sm:px-6">
          <DialogClose className="h-11 rounded-lg border border-border bg-card px-5 text-base font-semibold hover:bg-hover">
            Close
          </DialogClose>
          {product.status === "approved" && (
            <Link
              href={`/products/${product.id}`}
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-base font-semibold text-primary-foreground hover:bg-primary-hover"
            >
              Open public page
              <ArrowUpRightIcon aria-hidden="true" className="size-5" />
            </Link>
          )}
        </div>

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
