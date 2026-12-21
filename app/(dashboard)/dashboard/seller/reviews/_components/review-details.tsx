import { effectivePrice } from "../../../_lib/demo-catalog"
import Link from "next/link"
import { ExternalLinkIcon, LockIcon } from "lucide-react"

import { VerifiedPurchase } from "@/components/product/verified-purchase"
import { cardClass } from "../../../_components/dashboard-styles"
import { ProductThumb } from "../../../_components/product-thumb"
import { findProduct, type SellerReview } from "../../_lib/seller-demo"
import { SellerAvatar } from "@/components/product/seller-avatar"
import { Stars } from "@/components/product/stars"
import { formatBdt, formatDate } from "@/lib/format"
import { cn } from "@/lib/utils"

const ratingLabels = ["", "Poor", "Fair", "Good", "Very good", "Excellent"]

/** Large view of one review beside the list (large screens only). Read-only on purpose. */
export function ReviewDetails({ review }: { review: SellerReview }) {
  const product = findProduct(review.productId)

  return (
    <aside
      aria-label="Review details"
      className={cn(
        cardClass,
        "hidden space-y-5 p-6 xl:sticky xl:top-24 xl:block"
      )}
    >
      <h2 className="font-display text-xl font-extrabold text-brand-midnight">
        Review details
      </h2>

      <div className="flex items-center gap-4">
        <SellerAvatar name={review.reviewer} size={56} className="text-base" />
        <div className="min-w-0">
          <p className="text-lg font-bold text-brand-midnight">
            {review.reviewer}
          </p>
          <div className="mt-1">
            <VerifiedPurchase />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <Stars value={review.rating} className="size-6" />
        <span className="font-bold text-brand-midnight">
          {review.rating}.0 · {ratingLabels[review.rating]}
        </span>
        <span className="text-[15px] text-brand-steel">
          {formatDate(review.createdAt)}
        </span>
      </div>

      <blockquote className="rounded-xl bg-brand-porcelain px-5 py-4 text-base leading-relaxed text-brand-midnight">
        “{review.comment}”
      </blockquote>

      <div className="overflow-hidden rounded-xl border border-brand-border">
        <ProductThumb
          src={product.image}
          className="aspect-[16/9] h-auto w-full rounded-none ring-0"
        />
        <div className="flex items-center justify-between gap-3 p-4">
          <div className="min-w-0">
            <p className="font-bold text-brand-midnight">{product.name}</p>
            <p className="text-sm text-brand-steel">
              {product.category} · {formatBdt(effectivePrice(product))}
            </p>
          </div>
          <Link
            href={`/products/${product.id}`}
            className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg border border-brand-border bg-white px-3.5 text-[15px] font-semibold text-brand-midnight transition-colors hover:bg-brand-porcelain"
          >
            View product
            <ExternalLinkIcon aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>

      <p className="flex items-start gap-2.5 text-sm text-brand-steel">
        <LockIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
        You cannot edit or delete this review. If it breaks the rules, contact
        support.
      </p>
    </aside>
  )
}
