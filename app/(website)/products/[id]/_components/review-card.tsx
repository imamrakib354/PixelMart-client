import { VerifiedBadge } from "./verified-badge"
import { ReviewComment } from "@/components/product/review-comment"
import { SellerAvatar } from "@/components/product/seller-avatar"
import { Stars } from "@/components/product/stars"
import { formatDate } from "@/lib/format"
import type { PublicReview } from "@/lib/types/reviewTypes"

/** One customer review: avatar, name, verified badge, stars, date and comment. */
export function ReviewCard({ review }: { review: PublicReview }) {
  return (
    <article className="flex gap-4 py-5">
      <SellerAvatar
        name={review.reviewer.name}
        image={review.reviewer.image}
        size={46}
      />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <h3 className="font-semibold text-brand-midnight">
            {review.reviewer.name}
          </h3>
          <VerifiedBadge />
          <time
            dateTime={review.createdAt}
            className="ml-auto text-sm text-brand-steel"
          >
            {formatDate(review.createdAt)}
          </time>
        </div>
        <p className="mt-1">
          <Stars value={review.rating} />
          <span className="sr-only">Rated {review.rating} out of 5.</span>
        </p>
        <ReviewComment
          text={review.comment}
          className="mt-1.5 text-brand-midnight/85"
        />
      </div>
    </article>
  )
}
