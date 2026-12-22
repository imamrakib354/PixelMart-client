import type { Metadata } from "next"

import { ReviewsWorkspace } from "./_components/reviews-workspace"
import { DashboardPageHeader } from "../../_components/dashboard-page-header"
import { LoadError } from "../../_components/load-error"
import {
  readParams,
  redirectPastEnd,
  type PageSearchParams,
} from "../../_lib/list-params"
import { getEligibleProducts, getMyReviews } from "@/lib/actions/reviews"

export const metadata: Metadata = { title: "My Reviews" }

const header = (
  <DashboardPageHeader
    title="My Reviews"
    description="Share what you think about the products you bought."
  />
)

/**
 * The buyer's reviews and the paid products still waiting for one. The URL decides what is
 * loaded, for example ?tab=published&sort=highest&page=2 (tab: waiting, published or removed).
 */
export default async function BuyerReviewsPage({
  searchParams,
}: {
  searchParams: PageSearchParams
}) {
  const params = await readParams(searchParams)
  const { tab, sort, page } = params
  const onWaitingTab = tab === "waiting"

  const [waiting, reviews] = await Promise.all([
    // The other tabs show the waiting products above the list, so they are loaded there too.
    getEligibleProducts(onWaitingTab ? { page } : { limit: "50" }),
    getMyReviews({
      status: tab === "removed" ? "removed" : "published",
      sort,
      page: onWaitingTab ? "" : page,
    }),
  ])

  if (waiting.error !== undefined || reviews.error !== undefined) {
    return (
      <div className="space-y-5">
        {header}
        <LoadError message={waiting.error ?? reviews.error ?? ""} />
      </div>
    )
  }
  redirectPastEnd(
    "/dashboard/buyer/reviews",
    params,
    onWaitingTab ? waiting.pagination : reviews.pagination
  )

  return (
    <div className="space-y-5">
      {header}
      <ReviewsWorkspace waiting={waiting} reviews={reviews} params={params} />
    </div>
  )
}
