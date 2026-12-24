import type { Metadata } from "next"

import { ProductPicker } from "./_components/product-picker"
import { RatingSummary } from "./_components/rating-summary"
import { ReviewList } from "./_components/review-list"
import { cardClass } from "../../_components/dashboard-styles"
import { DashboardPageHeader } from "../../_components/dashboard-page-header"
import { LoadError } from "../../_components/load-error"
import {
  readParams,
  redirectPastEnd,
  type PageSearchParams,
} from "../../_lib/list-params"
import { getSellerReviews } from "@/lib/actions/reviews"
import { cn } from "@/lib/utils"

export const metadata: Metadata = { title: "Reviews" }

const header = (
  <DashboardPageHeader
    title="Reviews"
    description="Verified buyer feedback on your products."
  />
)

/**
 * What buyers said about each of the seller's products, read only. The URL decides what is
 * loaded, for example ?productId=<id>&rating=4&sort=oldest&page=2
 */
export default async function SellerReviewsPage({
  searchParams,
}: {
  searchParams: PageSearchParams
}) {
  const params = await readParams(searchParams)
  const result = await getSellerReviews({
    productId: params.productId,
    rating: params.rating,
    sort: params.sort,
    page: params.page,
  })

  if (result.error !== undefined) {
    return (
      <div className="space-y-5">
        {header}
        <LoadError message={result.error} />
      </div>
    )
  }
  redirectPastEnd("/dashboard/seller/reviews", params, result.pagination)
  const selected = result.products.find(
    (product) => product.id === result.selectedId
  )

  return (
    <div className="space-y-5">
      {header}
      {selected ? (
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[300px_minmax(0,1fr)] 2xl:grid-cols-[360px_minmax(0,1fr)]">
          <ProductPicker products={result.products} selectedId={selected.id} />
          <div className="min-w-0 space-y-5">
            <RatingSummary
              product={selected}
              summary={result.summary}
              params={params}
            />
            <ReviewList
              reviews={result.reviews}
              pagination={result.pagination}
              hasReviews={result.summary.total > 0}
              params={params}
            />
          </div>
        </div>
      ) : (
        <p className={cn(cardClass, "px-5 py-12 text-center text-muted-foreground")}>
          Reviews appear here once one of your products is approved and a buyer
          reviews it.
        </p>
      )}
    </div>
  )
}
