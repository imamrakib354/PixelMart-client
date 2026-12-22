import type { Metadata } from "next"

import { ReviewFilters } from "./_components/review-filters"
import { ReviewTabs } from "./_components/review-tabs"
import { ReviewsWorkspace } from "./_components/reviews-workspace"
import { DashboardPageHeader } from "../../_components/dashboard-page-header"
import { LoadError } from "../../_components/load-error"
import {
  readParams,
  redirectPastEnd,
  type PageSearchParams,
} from "../../_lib/list-params"
import { getAdminReviews } from "@/lib/actions/reviews"

export const metadata: Metadata = { title: "Review Management" }

const header = (
  <DashboardPageHeader
    title="Review Management"
    description="Read customer reviews and remove the ones that break the rules."
  />
)

/**
 * Every customer review, and removal that needs a moderation reason. The URL decides what is
 * loaded, for example ?search=orbit&rating=5&status=removed&sort=oldest&page=2
 */
export default async function AdminReviewsPage({
  searchParams,
}: {
  searchParams: PageSearchParams
}) {
  const params = await readParams(searchParams)
  const result = await getAdminReviews({
    search: params.search,
    rating: params.rating,
    status: params.status,
    sort: params.sort,
    page: params.page,
  })

  if (result.error !== undefined) {
    return (
      <div className="space-y-5">
        {header}
        <ReviewFilters params={params} />
        <LoadError message={result.error} />
      </div>
    )
  }
  redirectPastEnd("/dashboard/admin/reviews", params, result.pagination)

  return (
    <div className="space-y-5">
      {header}
      <ReviewFilters params={params} />
      <ReviewTabs params={params} counts={result.counts} />
      <ReviewsWorkspace
        reviews={result.reviews}
        pagination={result.pagination}
      />
    </div>
  )
}
