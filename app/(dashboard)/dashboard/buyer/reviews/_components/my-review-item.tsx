import Link from "next/link"
import { PencilIcon, ShieldAlertIcon, Trash2Icon } from "lucide-react"

import { ProductThumb } from "../../../_components/product-thumb"
import { ReviewComment } from "@/components/product/review-comment"
import { Stars } from "@/components/product/stars"
import { formatDate } from "@/lib/format"
import type { BuyerReview } from "@/lib/types/reviewTypes"
import { cn } from "@/lib/utils"

const nameClass = "font-display text-xl font-extrabold text-brand-midnight"

/**
 * One review with Edit and Delete. A review removed by an admin shows the reason instead and
 * cannot be changed.
 */
export function MyReviewItem({
  review,
  open,
  busy,
  onEdit,
  onDelete,
}: {
  review: BuyerReview
  /** Its form is open beside the list. */
  open: boolean
  busy: boolean
  onEdit: () => void
  onDelete: () => void
}) {
  const { product, removed } = review

  return (
    <article
      className={cn(
        "flex gap-4 border-l-4 px-4 py-5 sm:px-5",
        open ? "border-brand-teal bg-brand-tint/50" : "border-transparent"
      )}
    >
      <ProductThumb
        src={product.thumbnailUrl}
        className={cn(
          "aspect-[4/3] h-auto w-24 shrink-0 self-start rounded-xl sm:w-36",
          removed && "opacity-60 grayscale"
        )}
      />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          {product.isPublic ? (
            <Link
              href={`/products/${product.id}`}
              className={cn(
                nameClass,
                "underline-offset-4 outline-none hover:underline focus-visible:underline"
              )}
            >
              {product.name}
            </Link>
          ) : (
            <p className={nameClass}>{product.name}</p>
          )}
          {removed && (
            <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-bold text-red-600">
              <ShieldAlertIcon aria-hidden="true" className="size-3.5" />
              Removed by admin
            </span>
          )}
        </div>

        <div className="mt-1 flex flex-wrap items-center gap-2.5">
          <Stars value={review.rating} className="size-4.5" />
          <span className="sr-only">Rated {review.rating} out of 5.</span>
          <span className="text-sm text-brand-steel">
            Reviewed {formatDate(review.createdAt)}
          </span>
        </div>
        <ReviewComment
          text={review.comment}
          className={cn(
            "mt-2",
            removed ? "text-brand-steel" : "text-brand-midnight"
          )}
        />

        {removed ? (
          <p className="mt-3 rounded-xl bg-red-50 px-4 py-3 text-[15px] break-words text-red-800">
            <strong>Reason:</strong> {removed.reason}
            <span className="mt-0.5 block text-sm text-red-700/80">
              Removed on {formatDate(removed.at)}. A removed review cannot be
              edited or written again.
            </span>
          </p>
        ) : (
          <div className="mt-3 flex items-center gap-1">
            <button
              type="button"
              disabled={busy}
              onClick={onEdit}
              className="inline-flex h-10 items-center gap-2 rounded-lg px-3 text-[15px] font-semibold text-brand-teal-hover outline-none hover:bg-brand-tint focus-visible:ring-2 focus-visible:ring-brand-teal disabled:opacity-60"
            >
              <PencilIcon aria-hidden="true" className="size-4.5" />
              Edit
            </button>
            <span aria-hidden="true" className="h-5 w-px bg-brand-border" />
            <button
              type="button"
              disabled={busy}
              onClick={onDelete}
              className="inline-flex h-10 items-center gap-2 rounded-lg px-3 text-[15px] font-semibold text-red-600 outline-none hover:bg-red-50 focus-visible:ring-2 focus-visible:ring-red-400 disabled:opacity-60"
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
