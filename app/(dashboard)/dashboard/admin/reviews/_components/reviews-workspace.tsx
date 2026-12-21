"use client"

import { Fragment, useState } from "react"
import { ShieldAlertIcon, Trash2Icon } from "lucide-react"

import { RemoveReviewPanel } from "./remove-review-panel"
import { ReviewTabs, type ReviewTab } from "./review-tabs"
import {
  cardClass,
  tdClass,
  thClass,
} from "../../../_components/dashboard-styles"
import { ProductThumb } from "../../../_components/product-thumb"
import { TablePagination } from "../../../_components/table-pagination"
import { findDemoProduct } from "../../../_lib/demo-catalog"
import { demoReviews, reviewCounts } from "../../../_lib/demo-reviews"
import { SellerAvatar } from "@/components/product/seller-avatar"
import { Stars } from "@/components/product/stars"
import { formatDate } from "@/lib/format"
import { cn } from "@/lib/utils"

const COLUMNS = 6

/** Published and removed reviews. "Remove" opens a panel under the row that asks for the reason. */
export function ReviewsWorkspace() {
  const [tab, setTab] = useState<ReviewTab>("published")
  const [removingId, setRemovingId] = useState<string | null>(null)
  const rows = demoReviews.filter((review) =>
    tab === "removed" ? review.removed : !review.removed
  )

  function handleTabChange(next: ReviewTab) {
    setTab(next)
    setRemovingId(null)
  }

  return (
    <>
      <ReviewTabs
        active={tab}
        counts={reviewCounts}
        onChange={handleTabChange}
      />

      <section
        aria-label="Reviews"
        className={cn(cardClass, "flex flex-col overflow-hidden")}
      >
        <div className="@container overflow-x-auto">
          <table className="w-full min-w-[900px] border-collapse">
            <thead className="border-b border-brand-border bg-brand-porcelain/60">
              <tr>
                <th scope="col" className={thClass}>
                  Reviewer
                </th>
                <th scope="col" className={thClass}>
                  Product
                </th>
                <th scope="col" className={thClass}>
                  Rating
                </th>
                <th scope="col" className={thClass}>
                  Comment
                </th>
                <th scope="col" className={thClass}>
                  Review date
                </th>
                <th scope="col" className={cn(thClass, "text-right")}>
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {rows.map((review) => {
                const product = findDemoProduct(review.productId)
                const removing = review.id === removingId
                return (
                  <Fragment key={review.id}>
                    <tr className={cn(removing && "bg-red-50/50")}>
                      <td className={tdClass}>
                        <div className="flex items-center gap-3">
                          <SellerAvatar name={review.reviewer} size={40} />
                          <span className="font-bold whitespace-nowrap">
                            {review.reviewer}
                          </span>
                        </div>
                      </td>
                      <td className={cn(tdClass, "min-w-[200px]")}>
                        <div className="flex items-center gap-3">
                          <ProductThumb
                            src={product.image}
                            className="h-10 w-14"
                          />
                          <span className="font-semibold">{product.name}</span>
                        </div>
                      </td>
                      <td className={cn(tdClass, "whitespace-nowrap")}>
                        <Stars value={review.rating} className="size-4.5" />
                      </td>
                      <td
                        className={cn(tdClass, "max-w-[300px] min-w-[220px]")}
                      >
                        <p className="line-clamp-2 break-words">
                          {review.comment}
                        </p>
                        {review.removed && (
                          <p className="mt-1.5 text-sm text-red-700">
                            <strong>Reason:</strong> {review.removed.reason}
                          </p>
                        )}
                      </td>
                      <td className={cn(tdClass, "whitespace-nowrap")}>
                        {formatDate(review.createdAt)}
                      </td>
                      <td className={cn(tdClass, "text-right")}>
                        {review.removed ? (
                          <div className="flex flex-col items-end gap-1">
                            <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2.5 py-1 text-sm font-semibold text-red-600">
                              <ShieldAlertIcon
                                aria-hidden="true"
                                className="size-3.5"
                              />
                              Removed
                            </span>
                            <span className="text-sm whitespace-nowrap text-brand-steel">
                              {formatDate(review.removed.at)}
                            </span>
                          </div>
                        ) : (
                          <button
                            type="button"
                            aria-expanded={removing}
                            onClick={() =>
                              setRemovingId(removing ? null : review.id)
                            }
                            className={cn(
                              "inline-flex h-10 items-center gap-2 rounded-lg border px-3.5 text-[15px] font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-red-400",
                              removing
                                ? "border-red-300 bg-red-50 text-red-700"
                                : "border-brand-border bg-white text-red-600 hover:bg-red-50"
                            )}
                          >
                            <Trash2Icon aria-hidden="true" className="size-4" />
                            Remove
                          </button>
                        )}
                      </td>
                    </tr>
                    {removing && (
                      <tr className="bg-red-50/30">
                        <td colSpan={COLUMNS} className="p-0">
                          <div className="sticky left-0 w-[100cqw] p-3 sm:p-4">
                            <RemoveReviewPanel
                              reviewerName={review.reviewer}
                              onCancel={() => setRemovingId(null)}
                            />
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                )
              })}
            </tbody>
          </table>
        </div>

        <TablePagination
          pagination={{
            page: 1,
            limit: rows.length,
            total: reviewCounts[tab],
            totalPages: Math.ceil(reviewCounts[tab] / rows.length),
          }}
          label="reviews"
        />
      </section>
    </>
  )
}
