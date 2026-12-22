"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { toast } from "react-toastify"

import { MyReviewsList } from "./my-reviews-list"
import { ReviewComposer } from "./review-composer"
import { WaitingProducts } from "./waiting-products"
import { ConfirmDialog } from "../../../_components/confirm-dialog"
import { createReview, deleteReview, updateReview } from "@/lib/actions/reviews"
import type { ListQuery } from "@/lib/types/orderTypes"
import type {
  BuyerReview,
  BuyerReviewsResult,
  EligibleProductsResult,
} from "@/lib/types/reviewTypes"
import { cn } from "@/lib/utils"

/**
 * The buyer's paid products and reviews. Writing or editing opens the form beside the list; after
 * a change the page loads again.
 */
export function ReviewsWorkspace({
  waiting,
  reviews,
  params,
}: {
  waiting: EligibleProductsResult
  reviews: BuyerReviewsResult
  params: ListQuery
}) {
  const router = useRouter()
  const [openId, setOpenId] = useState<string | null>(null)
  const [deleting, setDeleting] = useState<BuyerReview | null>(null)
  const [saving, setSaving] = useState(false)
  const [refreshing, startRefresh] = useTransition()
  const busy = saving || refreshing

  // The form closes by itself when its product is not on the page any more.
  const openReview = reviews.reviews.find(
    (review) => review.product.id === openId && !review.removed
  )
  const openProduct =
    openReview?.product ??
    waiting.products.find((product) => product.id === openId)

  function open(productId: string) {
    setOpenId(productId)
    // On a narrow screen the form sits above the list: bring it into view once it exists.
    requestAnimationFrame(() =>
      document
        .getElementById("write-review")
        ?.scrollIntoView({ behavior: "smooth", block: "nearest" })
    )
  }

  async function handleSave(rating: number, comment: string) {
    if (!openProduct) return
    setSaving(true)
    const result = openReview
      ? await updateReview(openReview.id, rating, comment)
      : await createReview(openProduct.id, rating, comment)
    setSaving(false)
    if (result.error !== undefined) {
      toast.error(result.error)
      return
    }
    toast.success(
      openReview ? "Your review was updated." : "Thanks for your review!"
    )
    startRefresh(() => {
      setOpenId(null)
      router.refresh()
    })
  }

  async function handleDelete() {
    if (!deleting) return
    setSaving(true)
    const result = await deleteReview(deleting.id)
    setSaving(false)
    setDeleting(null)
    if (result.error !== undefined) {
      toast.error(result.error)
      return
    }
    toast.success("Your review was deleted.")
    startRefresh(() => {
      setOpenId(null)
      router.refresh()
    })
  }

  return (
    <>
      <WaitingProducts
        products={waiting.products}
        total={waiting.pagination.total}
        selectedId={openId}
        onSelect={open}
      />

      <div
        className={cn(
          "grid grid-cols-1 items-start gap-5",
          openProduct && "xl:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]"
        )}
      >
        <MyReviewsList
          waiting={waiting}
          reviews={reviews}
          params={params}
          openId={openId}
          busy={busy}
          onWrite={open}
          onDelete={setDeleting}
        />
        {openProduct && (
          <ReviewComposer
            key={openProduct.id}
            product={openProduct}
            review={openReview}
            busy={busy}
            onSave={handleSave}
            onClose={() => setOpenId(null)}
          />
        )}
      </div>

      <ConfirmDialog
        open={deleting !== null}
        title="Delete this review?"
        description="Your review will be removed from the product page. You can write a new one afterwards."
        confirmLabel="Delete review"
        danger
        busy={saving}
        onCancel={() => setDeleting(null)}
        onConfirm={handleDelete}
      />
    </>
  )
}
