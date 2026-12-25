"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, m } from "motion/react"

import { RemoveReviewPanel } from "./remove-review-panel"
import {
  cardClass,
  tdClass,
  thClass,
} from "../../../_components/dashboard-styles"
import { ProductThumb } from "../../../_components/product-thumb"
import { TablePagination } from "../../../_components/table-pagination"
import { PixelView } from "@/components/icons/pixel-icons"
import { ReviewComment } from "@/components/product/review-comment"
import { SellerAvatar } from "@/components/product/seller-avatar"
import { Stars } from "@/components/product/stars"
import { formatDate } from "@/lib/format"
import { duration, ease } from "@/lib/motion"
import type { AdminReview } from "@/lib/types/reviewTypes"
import type { Pagination } from "@/lib/types/orderTypes"
import { cn } from "@/lib/utils"

/** The reviews table with the chosen review's full details beside it. */
export function ReviewsWorkspace({
  reviews,
  pagination,
}: {
  reviews: AdminReview[]
  pagination: Pagination
}) {
  const [openId, setOpenId] = useState<string | null>(null)
  // The panel closes by itself when its review is not in the list any more.
  const selected = reviews.find((review) => review.id === openId) ?? null

  // Escape closes the details panel.
  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpenId(null)
    }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [])

  return (
    <div
      className={cn(
        "grid grid-cols-[minmax(0,1fr)] transition-[grid-template-columns,column-gap] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
        selected
          ? "xl:grid-cols-[minmax(0,1fr)_360px] xl:gap-x-4 2xl:grid-cols-[minmax(0,1fr)_400px]"
          : "xl:grid-cols-[minmax(0,1fr)_0px]"
      )}
    >
      <section
        aria-label="Reviews"
        className={cn(cardClass, "self-start overflow-hidden")}
      >
        <div className="@container relative overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse">
            <thead className="border-b border-border bg-surface/60">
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
                <th
                  scope="col"
                  className={cn(thClass, "hidden @4xl:table-cell")}
                >
                  Review date
                </th>
                <th scope="col" className={cn(thClass, "text-right")}>
                  View
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {reviews.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-12 text-center text-muted-foreground"
                  >
                    No reviews match.
                  </td>
                </tr>
              )}
              {reviews.map((review) => {
                const { product, reviewer } = review
                const active = review.id === selected?.id
                return (
                  <tr
                    key={review.id}
                    onClick={() => setOpenId(active ? null : review.id)}
                    className={cn(
                      "cursor-pointer",
                      active ? "bg-accent/60" : "hover:bg-hover/60"
                    )}
                  >
                    <td className={tdClass}>
                      <div className="flex items-center gap-3">
                        <SellerAvatar
                          name={reviewer.name}
                          image={reviewer.image}
                          size={38}
                        />
                        <div>
                          <p className="font-bold whitespace-nowrap">
                            {reviewer.name}
                          </p>
                          <p className="text-sm whitespace-nowrap text-muted-foreground @4xl:hidden">
                            {formatDate(review.createdAt)}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className={tdClass}>
                      <div className="flex items-center gap-3">
                        <ProductThumb
                          src={product.thumbnailUrl}
                          className="hidden h-10 w-14 @5xl:block"
                        />
                        <span className="font-semibold">{product.name}</span>
                      </div>
                    </td>
                    <td className={cn(tdClass, "whitespace-nowrap")}>
                      <Stars value={review.rating} />
                      <span className="sr-only">{review.rating} of 5</span>
                    </td>
                    <td className={cn(tdClass, "w-full max-w-0 min-w-44")}>
                      <ReviewComment text={review.comment} lines={1} />
                    </td>
                    <td
                      className={cn(
                        tdClass,
                        "hidden whitespace-nowrap @4xl:table-cell"
                      )}
                    >
                      {formatDate(review.createdAt)}
                    </td>
                    <td className={cn(tdClass, "text-right")}>
                      <button
                        type="button"
                        aria-expanded={active}
                        aria-label={`Show details of the review by ${reviewer.name}`}
                        onClick={(event) => {
                          event.stopPropagation()
                          setOpenId(active ? null : review.id)
                        }}
                        className={cn(
                          "group/icon inline-flex size-9 items-center justify-center rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring",
                          active
                            ? "bg-primary text-primary-foreground"
                            : "border border-border text-foreground hover:bg-card"
                        )}
                      >
                        <PixelView
                          aria-hidden="true"
                          className="size-5 pixel-bright"
                        />
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <TablePagination pagination={pagination} label="reviews" />
      </section>

      {/* A column beside the table on wide screens, a drawer from the right on smaller ones. */}
      <div className="min-w-0 xl:overflow-x-clip">
        <AnimatePresence>
          {selected && (
            <m.aside
              key="panel"
              aria-label="Review details"
              initial={{ opacity: 0, x: 48 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 48 }}
              transition={{ duration: duration.enter, ease }}
              className="fixed inset-y-0 right-0 z-40 w-full max-w-[420px] overflow-y-auto border-l border-border bg-card shadow-2xl xl:sticky xl:inset-auto xl:top-[104px] xl:z-auto xl:max-h-[calc(100dvh-120px)] xl:w-[360px] xl:max-w-none xl:rounded-2xl xl:border xl:shadow-[0_8px_24px_-16px_rgb(var(--shadow-ink)/0.25)] 2xl:w-[400px]"
            >
              <RemoveReviewPanel
                key={selected.id}
                review={selected}
                onClose={() => setOpenId(null)}
              />
            </m.aside>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
