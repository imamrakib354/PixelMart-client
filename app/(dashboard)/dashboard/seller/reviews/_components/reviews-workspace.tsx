"use client"

import { useState } from "react"

import { ReviewDetails } from "./review-details"
import { ReviewList } from "./review-list"
import { sellerReviews } from "../../_lib/seller-demo"

/** The review list with the chosen review on the right. Only the chosen review is state. */
export function ReviewsWorkspace() {
  const [selectedId, setSelectedId] = useState(sellerReviews[0].id)
  const selected =
    sellerReviews.find((review) => review.id === selectedId) ?? sellerReviews[0]

  return (
    <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
      <ReviewList selectedId={selected.id} onSelect={setSelectedId} />
      <ReviewDetails review={selected} />
    </div>
  )
}
