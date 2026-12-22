import Link from "next/link"
import { ArrowDownUpIcon } from "lucide-react"

import { MyReviewItem } from "./my-review-item"
import { WaitingItem } from "./waiting-item"
import { cardClass } from "../../../_components/dashboard-styles"
import { FilterBar } from "../../../_components/filter-bar"
import { SelectBox } from "../../../_components/filter-fields"
import { TablePagination } from "../../../_components/table-pagination"
import { toQueryString } from "@/lib/helpers/query-string"
import { reviewSortOptions } from "@/lib/reviews"
import type { ListQuery } from "@/lib/types/orderTypes"
import type {
  BuyerReview,
  BuyerReviewsResult,
  EligibleProductsResult,
} from "@/lib/types/reviewTypes"
import { cn } from "@/lib/utils"

const emptyText: Record<string, string> = {
  waiting: "No product is waiting for your review.",
  published: "You have not reviewed anything yet.",
  removed: "An admin has not removed any of your reviews.",
}

/** Tabs, sorting and the rows: products still to review first, then the reviews. */
export function MyReviewsList({
  waiting,
  reviews,
  params,
  openId,
  busy,
  onWrite,
  onDelete,
}: {
  waiting: EligibleProductsResult
  reviews: BuyerReviewsResult
  params: ListQuery
  openId: string | null
  busy: boolean
  onWrite: (productId: string) => void
  onDelete: (review: BuyerReview) => void
}) {
  const { counts, pagination } = reviews
  const waitingTotal = waiting.pagination.total
  const tab = params.tab && params.tab in emptyText ? params.tab : ""
  const tabs = [
    { value: "", label: "All", count: waitingTotal + counts.published },
    { value: "waiting", label: "To review", count: waitingTotal },
    { value: "published", label: "Reviewed", count: counts.published },
    // Shown only to a buyer whose review was removed.
    ...(counts.removed > 0
      ? [{ value: "removed", label: "Removed", count: counts.removed }]
      : []),
  ]

  // "All" shows the waiting products once, above the first page of reviews.
  const waitingRows =
    tab === "waiting" || (tab === "" && pagination.page === 1)
      ? waiting.products
      : []
  const reviewRows = tab === "waiting" ? [] : reviews.reviews

  return (
    <section
      aria-label="My purchases and reviews"
      className={cn(cardClass, "overflow-hidden")}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-5">
        <nav aria-label="Show" className="flex flex-wrap gap-1">
          {tabs.map((item) => (
            <Link
              key={item.value}
              href={`/dashboard/buyer/reviews${toQueryString({
                sort: params.sort,
                tab: item.value,
              })}`}
              scroll={false}
              aria-current={tab === item.value ? "true" : undefined}
              className={cn(
                "inline-flex h-10 items-center gap-2 rounded-lg px-3.5 text-[15px] font-semibold outline-none focus-visible:ring-2 focus-visible:ring-brand-teal",
                tab === item.value
                  ? "bg-brand-teal text-white"
                  : "text-brand-midnight hover:bg-brand-porcelain"
              )}
            >
              {item.label}
              <span className="tabular-nums opacity-70">{item.count}</span>
            </Link>
          ))}
        </nav>
        {tab !== "waiting" && (
          <FilterBar>
            <SelectBox
              name="sort"
              label="Sort reviews"
              icon={ArrowDownUpIcon}
              options={reviewSortOptions}
              defaultValue={params.sort}
            />
          </FilterBar>
        )}
      </div>

      <div className="divide-y divide-brand-border border-t border-brand-border">
        {waitingRows.length + reviewRows.length === 0 && (
          <p className="px-5 py-12 text-center text-brand-steel">
            {emptyText[tab] ??
              "Products you buy appear here, ready for your review."}
          </p>
        )}
        {waitingRows.map((product) => (
          <WaitingItem
            key={product.id}
            product={product}
            open={product.id === openId}
            onWrite={() => onWrite(product.id)}
          />
        ))}
        {reviewRows.map((review) => (
          <MyReviewItem
            key={review.id}
            review={review}
            open={review.product.id === openId}
            busy={busy}
            onEdit={() => onWrite(review.product.id)}
            onDelete={() => onDelete(review)}
          />
        ))}
      </div>

      <TablePagination
        pagination={tab === "waiting" ? waiting.pagination : pagination}
        label={tab === "waiting" ? "products to review" : "reviews"}
      />
    </section>
  )
}
