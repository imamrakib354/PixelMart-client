"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { PencilIcon, Trash2Icon } from "lucide-react"
import { toast } from "react-toastify"

import { ReviewForm } from "./review-form"
import { ReviewComment } from "@/components/product/review-comment"
import { Stars } from "@/components/product/stars"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { createReview, deleteReview, updateReview } from "@/lib/actions/reviews"
import { formatDate } from "@/lib/format"
import type { OwnReview } from "@/lib/types/reviewTypes"

/**
 * The buyer's own review: the form until there is one, then the review with Edit and Delete.
 * After a change the page loads again, so the list, average and count change with it.
 */
export function MyReview({
  productId,
  name,
  image,
  review,
}: {
  productId: string
  name: string
  image: string
  review: OwnReview | null
}) {
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [refreshing, startRefresh] = useTransition()
  const [editing, setEditing] = useState(false)
  const [confirming, setConfirming] = useState(false)

  const busy = saving || refreshing

  async function handleSave(rating: number, comment: string) {
    setSaving(true)
    const result = review
      ? await updateReview(review.id, rating, comment)
      : await createReview(productId, rating, comment)
    setSaving(false)
    if (result.error !== undefined) {
      toast.error(result.error)
      return
    }
    toast.success(
      review ? "Your review was updated." : "Thanks for your review!"
    )
    startRefresh(() => {
      setEditing(false)
      router.refresh()
    })
  }

  async function handleDelete() {
    if (!review) return
    setSaving(true)
    const result = await deleteReview(review.id)
    setSaving(false)
    setConfirming(false)
    if (result.error !== undefined) {
      toast.error(result.error)
      return
    }
    toast.success("Your review was deleted.")
    startRefresh(() => router.refresh())
  }

  if (!review || editing) {
    return (
      <ReviewForm
        key={editing ? "edit" : "new"}
        name={name}
        image={image}
        review={review}
        busy={busy}
        onSave={handleSave}
        onCancel={editing ? () => setEditing(false) : undefined}
      />
    )
  }

  return (
    <div className="rounded-2xl border border-primary/40 bg-accent/50 p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-xl font-extrabold text-foreground">
            Your review
          </h3>
          <p className="mt-1 flex items-center gap-2.5 text-sm text-muted-foreground">
            <Stars value={review.rating} className="size-5" />
            <span className="sr-only">Rated {review.rating} out of 5.</span>
            <time dateTime={review.createdAt}>
              {formatDate(review.createdAt)}
            </time>
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={busy}
            onClick={() => setEditing(true)}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-border bg-card px-3.5 text-sm font-semibold text-foreground outline-none hover:border-primary/50 hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"
          >
            <PencilIcon aria-hidden="true" className="size-4" />
            Edit
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => setConfirming(true)}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-destructive-border bg-card px-3.5 text-sm font-semibold text-destructive outline-none hover:bg-destructive-surface focus-visible:ring-2 focus-visible:ring-destructive"
          >
            <Trash2Icon aria-hidden="true" className="size-4" />
            Delete
          </button>
        </div>
      </div>
      <ReviewComment
        text={review.comment}
        className="mt-3 text-foreground"
      />

      <AlertDialog
        open={confirming}
        onOpenChange={(open) => !saving && setConfirming(open)}
      >
        <AlertDialogContent className="bg-popover p-6 data-[size=default]:sm:max-w-md">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display text-xl font-extrabold text-foreground">
              Delete your review?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-base text-muted-foreground">
              Your rating and comment will be removed from this product. You can
              write a new review later.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="-mx-6 -mb-6 border-border bg-popover px-6 pb-6">
            <AlertDialogCancel className="h-11 border-border bg-card px-5 text-base text-foreground hover:bg-hover">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={saving}
              className="h-11 bg-destructive-solid px-5 text-base text-white hover:bg-destructive-solid-hover"
            >
              {saving ? "Deleting..." : "Delete review"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
