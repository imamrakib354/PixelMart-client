"use client"

import { useState } from "react"
import Image from "next/image"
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
import { formatBdt } from "@/lib/format"
import { cardClass } from "../../_components/admin-styles"
import { StatusPill } from "../../_components/status-pill"
import {
  statusLabels,
  statusTones,
  type ProductStatus,
} from "../_lib/product-status"
import type { SampleProduct } from "../_lib/sample-products"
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

// The info box above the buttons. Rejected and archived show the product's own reason.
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
  "inline-flex h-12 min-w-[6.5rem] flex-1 items-center justify-center gap-2 rounded-lg text-base font-semibold transition-colors"

const arrowClass =
  "absolute top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-brand-midnight/70 text-white"

/** Review card for the selected product. Its info box and buttons change with the product's status. */
export function ProductReviewCard({ product }: { product: SampleProduct }) {
  const [dialog, setDialog] = useState<"reject" | "archive" | null>(null)
  const notice = notices[product.status]
  const NoticeIcon = notice.icon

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
              className="w-48 rounded-xl border border-brand-border bg-white p-2 shadow-[0_12px_32px_rgba(15,23,42,0.12)] ring-0"
            >
              <DropdownMenuItem
                variant="destructive"
                className="h-10 gap-3 rounded-lg px-3 text-[15px] font-medium text-red-600 focus:bg-red-50 focus:text-red-600"
              >
                <Trash2Icon aria-hidden="true" />
                Delete product
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="mt-4 border-t border-brand-border pt-5">
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-brand-tint">
          <Image
            src={`/demo/products/${product.image}.svg`}
            alt={`${product.name} preview`}
            fill
            sizes="440px"
            unoptimized
            className="object-cover"
          />
          <button
            type="button"
            aria-label="Previous image"
            className={`${arrowClass} left-3`}
          >
            <ChevronLeftIcon aria-hidden="true" className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Next image"
            className={`${arrowClass} right-3`}
          >
            <ChevronRightIcon aria-hidden="true" className="size-5" />
          </button>
          <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-midnight/70 px-3 py-1 text-sm font-semibold text-white">
            1 / 4
          </span>
        </div>

        <div className="mt-4 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="font-display text-2xl font-extrabold text-brand-midnight">
              {product.name}
            </h3>
            <p className="mt-1 text-base text-brand-steel">
              {product.seller} · {product.category}
            </p>
          </div>
          <p className="font-display text-2xl font-extrabold text-brand-midnight">
            {formatBdt(product.pricePaisa)}
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-brand-border pt-5 text-[15px] text-brand-midnight">
        <span className="inline-flex items-center gap-2">
          <FileArchiveIcon
            aria-hidden="true"
            className="size-5 text-brand-steel"
          />
          ZIP · 12.4 MB
        </span>
        <span className="inline-flex items-center gap-2">
          <CalendarDaysIcon
            aria-hidden="true"
            className="size-5 text-brand-steel"
          />
          {product.submitted}
        </span>
        <span className="inline-flex shrink-0 items-center gap-1.5 font-semibold whitespace-nowrap text-brand-teal underline underline-offset-4">
          View details
          <ExternalLinkIcon aria-hidden="true" className="size-4" />
        </span>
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
          <p className="text-[15px] text-brand-steel">
            {product.reason ?? notice.text}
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
        onOpenChange={(isOpen) => setDialog(isOpen ? "reject" : null)}
      />
      <ProductArchiveDialog
        product={product}
        open={dialog === "archive"}
        onOpenChange={(isOpen) => setDialog(isOpen ? "archive" : null)}
      />
    </aside>
  )
}
