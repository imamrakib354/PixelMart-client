import type { Metadata } from "next"

import { ReviewFilters } from "./_components/review-filters"
import { ReviewsWorkspace } from "./_components/reviews-workspace"
import { DashboardPageHeader } from "../../_components/dashboard-page-header"

export const metadata: Metadata = { title: "Review Management" }

/** Review Management (design with demo data): customer reviews, with removal that needs a moderation reason. */
export default function AdminReviewsPage() {
  return (
    <div className="space-y-5">
      <DashboardPageHeader
        title="Review Management"
        description="Read customer reviews and remove the ones that break the rules."
      />
      <ReviewFilters />
      <ReviewsWorkspace />
    </div>
  )
}
