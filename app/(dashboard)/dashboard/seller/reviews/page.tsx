import type { Metadata } from "next"

import { RatingSummary } from "./_components/rating-summary"
import { ReviewFilters } from "./_components/review-filters"
import { ReviewsWorkspace } from "./_components/reviews-workspace"
import { DashboardPageHeader } from "../../_components/dashboard-page-header"

export const metadata: Metadata = { title: "Reviews" }

/** Reviews (design with demo data): verified buyer feedback on the seller's own products, read-only. */
export default function SellerReviewsPage() {
  return (
    <div className="space-y-5">
      <DashboardPageHeader
        title="Reviews"
        description="Verified buyer feedback on your products."
      />
      <RatingSummary />
      <ReviewFilters />
      <ReviewsWorkspace />
    </div>
  )
}
