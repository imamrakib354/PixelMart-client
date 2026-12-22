import { ReviewComment } from "@/components/product/review-comment"
import { SellerAvatar } from "@/components/product/seller-avatar"
import { Stars } from "@/components/product/stars"
import { VerifiedPurchase } from "@/components/product/verified-purchase"
import { formatDate } from "@/lib/format"
import type { PublicReview } from "@/lib/types/reviewTypes"

/** One review of the seller's product, read only. */
export function ReviewDetails({ review }: { review: PublicReview }) {
  const { reviewer } = review

  return (
    <article className="flex gap-3.5 px-4 py-4 sm:px-5">
      <SellerAvatar name={reviewer.name} image={reviewer.image} size={46} />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h3 className="font-bold text-brand-midnight">{reviewer.name}</h3>
          <VerifiedPurchase />
          <span className="ml-auto text-sm text-brand-steel">
            {formatDate(review.createdAt)}
          </span>
        </div>
        <p className="mt-1">
          <Stars value={review.rating} />
          <span className="sr-only">Rated {review.rating} out of 5.</span>
        </p>
        <ReviewComment
          text={review.comment}
          lines={1}
          className="mt-1 text-brand-midnight"
        />
      </div>
    </article>
  )
}
