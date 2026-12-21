"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { toast } from "react-toastify"
import {
  ArchiveIcon,
  BanIcon,
  CalendarDaysIcon,
  CheckCircle2Icon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  ExternalLinkIcon,
  FileArchiveIcon,
  MoreHorizontalIcon,
  Trash2Icon,
  XIcon,
} from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { deleteAdminProduct, updateProductStatus } from "@/lib/actions/admin"
import { formatBdt, formatDate, formatFileSize } from "@/lib/format"
import type {
  AdminActionResult,
  AdminProduct,
  ProductStatus,
} from "@/lib/types/adminTypes"
import { cardClass } from "../../../_components/dashboard-styles"
import { ConfirmDialog } from "../../../_components/confirm-dialog"
import { StatusPill } from "../../../_components/status-pill"
import { statusLabels, statusTones } from "../../../_lib/product-status"
import { ProductArchiveDialog } from "./product-archive-dialog"
import { ProductRejectDialog } from "./product-reject-dialog"

type Action = "reject" | "archive" | "approve"

// Buttons shown for each status, in display order.
const actionsByStatus: Record<ProductStatus, Action[]> = {
  pending: ["reject", "archive", "approve"],
  approved: ["reject", "archive"],
  rejected: ["archive", "approve"],
  archived: ["reject", "approve"],
}

// The info box above the buttons. Rejected and archived show the saved reason instead of `text`.
const notices = {
  pending: {
    icon: ClockIcon,
    title: "Awaiting review",
    text: "This product is not yet listed.",
    boxClass: "bg-amber-50",
    iconClass: "text-amber-600",
  },
  approved: {
    icon: CheckCircle2Icon,
    title: "Live on PixelMart",
    text: "Customers can purchase this product.",
    boxClass: "bg-emerald-50",
    iconClass: "text-emerald-600",
  },
  rejected: {
    icon: BanIcon,
    title: "Rejection reason",
    text: "No reason recorded.",
    boxClass: "bg-red-50",
    iconClass: "text-red-500",
  },
  archived: {
    icon: ArchiveIcon,
    title: "Archive reason",
    text: "No reason recorded.",
    boxClass: "bg-slate-100",
    iconClass: "text-slate-500",
  },
} as const

const buttonBase =
  "inline-flex h-12 min-w-[6.5rem] flex-1 items-center justify-center gap-2 rounded-lg text-base font-semibold transition-colors disabled:opacity-60"

const arrowClass =
  "absolute top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-brand-midnight/70 text-white"

/** Review card for the selected product. Its info box and buttons change with the product's status. */
export function ProductReviewCard({
  product,
}: {
  product: AdminProduct | null
}) {
  const router = useRouter()
  const [dialog, setDialog] = useState<
    "approve" | "reject" | "archive" | "delete" | null
  >(null)
  const [busy, setBusy] = useState(false)
  const [imageIndex, setImageIndex] = useState(0)

  if (!product) {
    return (
      <aside
        aria-label="Product review"
        className={`${cardClass} flex flex-col p-5 sm:p-6`}
      >
        <h2 className="font-display text-2xl font-extrabold text-brand-midnight">
          Product review
        </h2>
        <p className="mt-4 border-t border-brand-border pt-5 text-brand-steel">
          No product selected.
        </p>
      </aside>
    )
  }

  const productId = product.id
  // The thumbnail first, then the preview images (without repeating the same picture).
  const images = [...new Set([product.thumbnailUrl, ...product.previewImages])]
  const notice = notices[product.status]
  const NoticeIcon = notice.icon
  const reason =
    product.status === "rejected"
      ? product.rejectionReason
      : product.status === "archived"
        ? product.archiveReason
        : null
  const canDelete =
    product.status === "rejected" || product.status === "archived"

  // Runs one change; closes the dialog and reloads the data only when it succeeded.
  async function runChange(change: () => Promise<AdminActionResult>) {
    setBusy(true)
    try {
      const result = await change()
      if (result.error !== undefined) {
        toast.error(result.error)
        return false
      }
      toast.success(result.message)
      setDialog(null)
      router.refresh()
      return true
    } catch {
      toast.error("Something went wrong. Please try again.")
      return false
    } finally {
      setBusy(false)
    }
  }

  function showImage(step: number) {
    setImageIndex((index) => (index + step + images.length) % images.length)
  }

  return (
    <aside
      aria-label="Product review"
      className={`${cardClass} flex flex-col p-5 sm:p-6`}
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-2xl font-extrabold text-brand-midnight">
          Product review
        </h2>
        <div className="flex items-center gap-3">
          <StatusPill tone={statusTones[product.status]}>
            {statusLabels[product.status]}
          </StatusPill>
          <DropdownMenu>
            <DropdownMenuTrigger
              aria-label="More actions"
              className="inline-flex size-9 items-center justify-center rounded-lg text-brand-midnight hover:bg-brand-porcelain data-[popup-open]:bg-brand-porcelain"
            >
              <MoreHorizontalIcon aria-hidden="true" className="size-5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-56 rounded-xl border border-brand-border bg-white p-2 shadow-[0_12px_32px_rgba(15,23,42,0.12)] ring-0"
            >
              <DropdownMenuItem
                variant="destructive"
                disabled={!canDelete}
                onClick={() => setDialog("delete")}
                className="h-10 gap-3 rounded-lg px-3 text-[15px] font-medium text-red-600 focus:bg-red-50 focus:text-red-600"
              >
                <Trash2Icon aria-hidden="true" />
                Delete product
              </DropdownMenuItem>
              {!canDelete && (
                <p className="px-3 pt-1 pb-2 text-sm text-brand-steel">
                  Reject or archive the product first.
                </p>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="mt-4 border-t border-brand-border pt-5">
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-brand-tint">
          <Image
            src={images[imageIndex]}
            alt={`${product.name} preview ${imageIndex + 1}`}
            fill
            sizes="440px"
            unoptimized
            className="object-cover"
          />
          {images.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                onClick={() => showImage(-1)}
                className={`${arrowClass} left-3`}
              >
                <ChevronLeftIcon aria-hidden="true" className="size-5" />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={() => showImage(1)}
                className={`${arrowClass} right-3`}
              >
                <ChevronRightIcon aria-hidden="true" className="size-5" />
              </button>
            </>
          )}
          <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-midnight/70 px-3 py-1 text-sm font-semibold text-white">
            {imageIndex + 1} / {images.length}
          </span>
        </div>

        <div className="mt-4 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="font-display text-2xl font-extrabold break-words text-brand-midnight">
              {product.name}
            </h3>
            <p className="mt-1 text-base text-brand-steel">
              {product.sellerName} · {product.categoryName}
            </p>
          </div>
          <div className="shrink-0 text-right">
            <p className="font-display text-2xl font-extrabold text-brand-midnight">
              {formatBdt(product.discountPricePaisa ?? product.pricePaisa)}
            </p>
            {product.discountPricePaisa !== null && (
              <p className="text-sm text-brand-steel line-through">
                {formatBdt(product.pricePaisa)}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-brand-border pt-5 text-[15px] text-brand-midnight">
        <span className="inline-flex items-center gap-2">
          <FileArchiveIcon
            aria-hidden="true"
            className="size-5 text-brand-steel"
          />
          {product.fileType.toUpperCase()} · {formatFileSize(product.fileSize)}
        </span>
        <span className="inline-flex items-center gap-2">
          <CalendarDaysIcon
            aria-hidden="true"
            className="size-5 text-brand-steel"
          />
          {formatDate(product.createdAt)}
        </span>
        <Link
          href={`/dashboard/admin/products/${productId}`}
          className="inline-flex shrink-0 items-center gap-1.5 font-semibold whitespace-nowrap text-brand-teal underline underline-offset-4 hover:text-brand-teal-hover"
        >
          View details
          <ExternalLinkIcon aria-hidden="true" className="size-4" />
        </Link>
      </div>

      <div
        className={`mt-5 flex items-center gap-4 rounded-lg px-4 py-3 ${notice.boxClass}`}
      >
        <NoticeIcon
          aria-hidden="true"
          className={`size-7 shrink-0 ${notice.iconClass}`}
        />
        <div className="min-w-0 border-l border-black/10 pl-4">
          <p className="text-base font-bold text-brand-midnight">
            {notice.title}
          </p>
          <p className="text-[15px] break-words text-brand-steel">
            {reason ?? notice.text}
          </p>
        </div>
      </div>

      <div className="mt-auto flex flex-wrap gap-3 pt-5">
        {actionsByStatus[product.status].map((action) => {
          if (action === "reject") {
            return (
              <button
                key={action}
                type="button"
                disabled={busy}
                onClick={() => setDialog("reject")}
                className={`${buttonBase} border border-red-300 bg-white text-red-600 hover:bg-red-50`}
              >
                <XIcon aria-hidden="true" className="size-5" />
                Reject
              </button>
            )
          }
          if (action === "archive") {
            return (
              <button
                key={action}
                type="button"
                disabled={busy}
                onClick={() => setDialog("archive")}
                className={`${buttonBase} border border-slate-300 bg-white text-brand-midnight hover:bg-brand-porcelain`}
              >
                <ArchiveIcon aria-hidden="true" className="size-5" />
                Archive
              </button>
            )
          }
          return (
            <button
              key={action}
              type="button"
              disabled={busy}
              onClick={() => setDialog("approve")}
              className={`${buttonBase} bg-brand-teal text-white hover:bg-brand-teal-hover`}
            >
              <CheckIcon aria-hidden="true" className="size-5" />
              Approve
            </button>
          )
        })}
      </div>

      <ProductRejectDialog
        product={product}
        open={dialog === "reject"}
        busy={busy}
        onOpenChange={(isOpen) => setDialog(isOpen ? "reject" : null)}
        onSubmit={(reason) =>
          runChange(() => updateProductStatus(productId, "rejected", reason))
        }
      />
      <ProductArchiveDialog
        product={product}
        open={dialog === "archive"}
        busy={busy}
        onOpenChange={(isOpen) => setDialog(isOpen ? "archive" : null)}
        onSubmit={(reason) =>
          runChange(() => updateProductStatus(productId, "archived", reason))
        }
      />
      <ConfirmDialog
        open={dialog === "approve"}
        title="Approve this product?"
        description={`${product.name} will be listed on PixelMart and buyers can purchase it.`}
        confirmLabel="Approve product"
        busy={busy}
        onConfirm={() =>
          runChange(() => updateProductStatus(productId, "approved"))
        }
        onCancel={() => setDialog(null)}
      />
      <ConfirmDialog
        open={dialog === "delete"}
        title="Delete this product permanently?"
        description={`${product.name} and its file will be removed for good. This cannot be undone.`}
        confirmLabel="Delete product"
        danger
        busy={busy}
        onConfirm={() => runChange(() => deleteAdminProduct(productId))}
        onCancel={() => setDialog(null)}
      />
    </aside>
  )
}
