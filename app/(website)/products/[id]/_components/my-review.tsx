"use client"

import { useState } from "react"
import { PencilIcon, Trash2Icon } from "lucide-react"
import { toast } from "react-toastify"

import { ReviewForm } from "./review-form"
import { Stars } from "@/components/product/stars"
import type { ProductReview } from "@/lib/types/productTypes"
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
import { formatDate } from "@/lib/format"

/** The buyer's own review with Edit (opens the form) and Delete (asks first). */
export function MyReview({ review }: { review: ProductReview }) {
  const [editing, setEditing] = useState(false)
  const [confirming, setConfirming] = useState(false)

  if (editing) {
    return (
      <ReviewForm
        title="Edit your review"
        initialRating={review.rating}
        initialComment={review.comment}
        submitLabel="Save changes"
        onCancel={() => setEditing(false)}
      />
    )
  }

  return (
    <div className="rounded-2xl border-2 border-brand-teal/40 bg-brand-tint/40 p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-xl font-extrabold text-brand-midnight">
            Your review
          </h3>
          <p className="mt-1 flex items-center gap-2.5 text-sm text-brand-steel">
            <Stars value={review.rating} />
            <span className="sr-only">Rated {review.rating} out of 5.</span>
            <time dateTime={review.createdAt}>
              {formatDate(review.createdAt)}
            </time>
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setEditing(true)}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-brand-border bg-white px-3.5 text-sm font-semibold text-brand-midnight outline-none hover:border-brand-teal/50 hover:bg-brand-tint focus-visible:ring-2 focus-visible:ring-brand-teal"
          >
            <PencilIcon aria-hidden="true" className="size-4" />
            Edit
          </button>
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-red-200 bg-white px-3.5 text-sm font-semibold text-red-600 outline-none hover:bg-red-50 focus-visible:ring-2 focus-visible:ring-red-500"
          >
            <Trash2Icon aria-hidden="true" className="size-4" />
            Delete
          </button>
        </div>
      </div>
      <p className="mt-3 text-[15px] leading-relaxed text-brand-midnight/85">
        {review.comment}
      </p>

      <AlertDialog open={confirming} onOpenChange={setConfirming}>
        <AlertDialogContent className="bg-white p-6 data-[size=default]:sm:max-w-md">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display text-xl font-extrabold text-brand-midnight">
              Delete your review?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-base text-brand-steel">
              Your rating and comment will be removed from this product. You can
              write a new review later.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="-mx-6 -mb-6 border-brand-border bg-white px-6 pb-6">
            <AlertDialogCancel className="h-11 border-brand-border bg-white px-5 text-base text-brand-midnight hover:bg-brand-porcelain dark:border-brand-border dark:bg-white dark:hover:bg-brand-porcelain">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => toast.info("Reviews will be available soon.")}
              className="h-11 bg-red-600 px-5 text-base text-white hover:bg-red-700"
            >
              Delete review
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
