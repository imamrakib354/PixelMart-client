import type { Metadata } from "next"

import { ReviewsWorkspace } from "./_components/reviews-workspace"
import { DashboardPageHeader } from "../../_components/dashboard-page-header"

export const metadata: Metadata = { title: "My Reviews" }

/** My Reviews (design with demo data): write, edit and delete reviews of products the buyer paid for. */
export default function BuyerReviewsPage() {
  return (
    <div className="space-y-5">
      <DashboardPageHeader
        title="My Reviews"
        description="Share what you think about the products you bought."
      />
      <ReviewsWorkspace />
    </div>
  )
}
