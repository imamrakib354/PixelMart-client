import { Stars } from "@/components/product/stars"
import { VerifiedBadge } from "./verified-badge"
import type { ProductReview } from "@/lib/types/productTypes"
import { SellerAvatar } from "@/components/product/seller-avatar"
import { formatDate } from "@/lib/format"

/** One customer review: avatar, name, verified badge, stars, date and comment. */
export function ReviewCard({ review }: { review: ProductReview }) {
  return (
    <article className="flex gap-4 py-5">
      <SellerAvatar name={review.name} image={review.image} size={44} />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <h3 className="font-semibold text-brand-midnight">{review.name}</h3>
          <VerifiedBadge />
        </div>
        <p className="mt-1 flex items-center gap-2.5 text-sm text-brand-steel">
          <Stars value={review.rating} />
          <span className="sr-only">Rated {review.rating} out of 5.</span>
          <time dateTime={review.createdAt}>
            {formatDate(review.createdAt)}
          </time>
        </p>
        <p className="mt-2 text-[15px] leading-relaxed text-brand-midnight/85">
          {review.comment}
        </p>
      </div>
    </article>
  )
}
