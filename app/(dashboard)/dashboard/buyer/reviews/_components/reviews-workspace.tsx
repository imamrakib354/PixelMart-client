"use client"

import { useState } from "react"
import { toast } from "react-toastify"

import { MyReviewsList } from "./my-reviews-list"
import { ReviewComposer } from "./review-composer"
import { WaitingProducts } from "./waiting-products"
import { ConfirmDialog } from "../../../_components/confirm-dialog"
import {
  reviewableProductIds,
  type DemoReview,
} from "../../../_lib/demo-reviews"

/** The review list and the form side by side. The list's Edit button turns the form into an editor. */
export function ReviewsWorkspace() {
  const [editing, setEditing] = useState<DemoReview | null>(null)
  const [productId, setProductId] = useState<string | null>(
    reviewableProductIds[0] ?? null
  )
  const [deleting, setDeleting] = useState<DemoReview | null>(null)

  function showForm() {
    document
      .getElementById("write-review")
      ?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  function handleWaitingSelect(id: string) {
    setEditing(null)
    setProductId(id)
    showForm()
  }

  function handleEdit(review: DemoReview) {
    setEditing(review)
    showForm()
  }

  function handleConfirmDelete() {
    setDeleting(null)
    toast.info("Deleting reviews will be available soon.")
  }

  return (
    <>
      <WaitingProducts
        productIds={reviewableProductIds}
        selectedId={editing ? null : productId}
        onSelect={handleWaitingSelect}
      />

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <MyReviewsList
          editingId={editing?.id ?? null}
          onEdit={handleEdit}
          onDelete={setDeleting}
        />
        <ReviewComposer
          key={editing ? editing.id : `new-${productId}`}
          reviewableIds={reviewableProductIds}
          initialProductId={productId}
          review={editing ?? undefined}
          onCancel={() => setEditing(null)}
        />
      </div>

      <ConfirmDialog
        open={deleting !== null}
        title="Delete this review?"
        description="Your review will be removed from the product page. You can write a new one afterwards."
        confirmLabel="Delete review"
        danger
        busy={false}
        onCancel={() => setDeleting(null)}
        onConfirm={handleConfirmDelete}
      />
    </>
  )
}
