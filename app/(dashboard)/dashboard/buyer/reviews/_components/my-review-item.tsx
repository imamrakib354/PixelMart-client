import Link from "next/link"
import { PencilIcon, ShieldAlertIcon, Trash2Icon } from "lucide-react"

import { ProductThumb } from "../../../_components/product-thumb"
import { findDemoProduct } from "../../../_lib/demo-catalog"
import type { DemoReview } from "../../../_lib/demo-reviews"
import { Stars } from "@/components/product/stars"
import { formatDate } from "@/lib/format"
import { cn } from "@/lib/utils"

/** One of the buyer's reviews. Published reviews can be edited or deleted; removed ones cannot. */
export function MyReviewItem({
  review,
  editing,
  onEdit,
  onDelete,
}: {
  review: DemoReview
  editing: boolean
  onEdit: () => void
  onDelete: () => void
}) {
  const product = findDemoProduct(review.productId)
  const removed = review.removed

  return (
    <article
      className={cn(
        "flex gap-4 border-l-4 px-4 py-5 sm:px-5",
        editing ? "border-brand-teal bg-brand-tint/50" : "border-transparent"
      )}
    >
      <ProductThumb
        src={product.image}
        className={cn(
          "aspect-[4/3] h-auto w-24 shrink-0 self-start rounded-xl sm:w-40",
          removed && "opacity-60 grayscale"
        )}
      />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <Link
            href={`/products/${product.id}`}
            className="font-display text-xl font-extrabold text-brand-midnight underline-offset-4 outline-none hover:underline focus-visible:underline"
          >
            {product.name}
          </Link>
          {removed && (
            <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-bold text-red-600">
              <ShieldAlertIcon aria-hidden="true" className="size-3.5" />
              Removed by admin
            </span>
          )}
        </div>
        <div className="mt-1 flex items-center gap-2.5">
          <Stars value={review.rating} className="size-5" />
          <span className="text-[15px] text-brand-steel">
            {formatDate(review.createdAt)}
          </span>
        </div>
        <p
          className={cn(
            "mt-2 text-base leading-relaxed break-words",
            removed ? "text-brand-steel" : "text-brand-midnight"
          )}
        >
          {review.comment}
        </p>

        {removed ? (
          <p className="mt-3 rounded-xl bg-red-50 px-4 py-3 text-[15px] text-red-800">
            <strong>Reason:</strong> {removed.reason}
            <span className="mt-0.5 block text-sm text-red-700/80">
              Removed on {formatDate(removed.at)}. A removed review cannot be
              edited.
            </span>
          </p>
        ) : (
          <div className="mt-3 flex items-center gap-1">
            <button
              type="button"
              onClick={onEdit}
              className="inline-flex h-10 items-center gap-2 rounded-lg px-3 text-[15px] font-semibold text-brand-teal-hover transition-colors outline-none hover:bg-brand-tint focus-visible:ring-2 focus-visible:ring-brand-teal"
            >
              <PencilIcon aria-hidden="true" className="size-4.5" />
              Edit
            </button>
            <span aria-hidden="true" className="h-5 w-px bg-brand-border" />
            <button
              type="button"
              onClick={onDelete}
              className="inline-flex h-10 items-center gap-2 rounded-lg px-3 text-[15px] font-semibold text-red-600 transition-colors outline-none hover:bg-red-50 focus-visible:ring-2 focus-visible:ring-red-400"
            >
              <Trash2Icon aria-hidden="true" className="size-4.5" />
              Delete
            </button>
          </div>
        )}
      </div>
    </article>
  )
}
