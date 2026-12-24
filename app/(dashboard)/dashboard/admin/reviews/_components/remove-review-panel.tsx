"use client"

import { useState, useTransition } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ExternalLinkIcon, Trash2Icon, XIcon } from "lucide-react"
import { toast } from "react-toastify"

import { ProductThumb } from "../../../_components/product-thumb"
import { SellerAvatar } from "@/components/product/seller-avatar"
import { Stars } from "@/components/product/stars"
import { VerifiedPurchase } from "@/components/product/verified-purchase"
import { removeReview } from "@/lib/actions/reviews"
import { formatDate } from "@/lib/format"
import { MAX_REASON, reviewRules } from "@/lib/reviews"
import type { AdminReview } from "@/lib/types/reviewTypes"
import { cn } from "@/lib/utils"

const headingClass = "text-sm font-bold text-muted-foreground"

/** Everything needed to decide: the full review, who wrote it, the product, and the removal form. */
export function RemoveReviewPanel({
  review,
  onClose,
}: {
  review: AdminReview
  onClose: () => void
}) {
  const router = useRouter()
  const [reason, setReason] = useState("")
  const [saving, setSaving] = useState(false)
  const [refreshing, startRefresh] = useTransition()
  const busy = saving || refreshing
  const { product, reviewer, removed } = review

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!reason.trim()) return
    setSaving(true)
    const result = await removeReview(review.id, reason.trim())
    setSaving(false)
    if (result.error !== undefined) {
      toast.error(result.error)
      return
    }
    toast.success("The review was removed.")
    startRefresh(() => {
      onClose()
      router.refresh()
    })
  }

  return (
    <div className="space-y-5 p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-xl font-extrabold text-foreground">
          Review details
        </h2>
        <button
          type="button"
          aria-label="Close details"
          onClick={onClose}
          className="inline-flex size-9 items-center justify-center rounded-lg text-muted-foreground outline-none hover:bg-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          <XIcon aria-hidden="true" className="size-5" />
        </button>
      </div>

      <div className="rounded-xl bg-surface p-4">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <Stars value={review.rating} className="size-5" />
          <span className="text-sm font-semibold text-foreground">
            {review.rating} of 5
          </span>
          <span className="ml-auto text-sm text-muted-foreground">
            {formatDate(review.createdAt)}
          </span>
        </div>
        <p className="mt-2 text-[15px] leading-relaxed break-words text-foreground">
          {review.comment}
        </p>
      </div>

      <div>
        <h3 className={headingClass}>Reviewer</h3>
        <div className="mt-2 flex items-center gap-3">
          <SellerAvatar name={reviewer.name} image={reviewer.image} size={48} />
          <div className="min-w-0">
            <p className="font-bold text-foreground">{reviewer.name}</p>
            <p className="text-sm break-all text-muted-foreground">
              {reviewer.email}
            </p>
          </div>
        </div>
        <dl className="mt-3 grid grid-cols-3 gap-2 text-center">
          {[
            ["Purchases", reviewer.purchases],
            ["Reviews", reviewer.reviews],
            ["Removed", reviewer.removed],
          ].map(([label, value]) => (
            <div
              key={label}
              className="rounded-lg border border-border py-2"
            >
              <dd className="font-display text-xl font-extrabold text-foreground">
                {value}
              </dd>
              <dt className="text-xs text-muted-foreground">{label}</dt>
            </div>
          ))}
        </dl>
        <p className="mt-2 flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
          {reviewer.joinedAt && `Member since ${formatDate(reviewer.joinedAt)}`}
          <VerifiedPurchase />
        </p>
      </div>

      <div>
        <h3 className={headingClass}>Product</h3>
        {/* Admins can open every product, also an archived one. */}
        <Link
          href={`/dashboard/admin/products/${product.id}`}
          className="mt-2 flex items-center gap-3 rounded-xl border border-border p-2.5 outline-none hover:bg-hover focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ProductThumb src={product.thumbnailUrl} className="h-12 w-16" />
          <span className="min-w-0 flex-1 font-semibold text-foreground">
            {product.name}
          </span>
          <ExternalLinkIcon
            aria-hidden="true"
            className="size-4 text-muted-foreground"
          />
        </Link>
      </div>

      {removed ? (
        <p className="rounded-xl bg-destructive-surface px-4 py-3 text-[15px] text-destructive-strong">
          <strong>Removed {formatDate(removed.at)}:</strong> {removed.reason}
        </p>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="space-y-3 border-t border-border pt-4"
        >
          <label
            htmlFor="removal-reason"
            className="block text-[15px] font-bold text-foreground"
          >
            Moderation reason <span className="text-destructive">(required)</span>
          </label>
          <div className="flex flex-wrap gap-1.5">
            {reviewRules.map((rule) => (
              <button
                key={rule}
                type="button"
                aria-pressed={reason === rule}
                onClick={() => setReason(rule)}
                className={cn(
                  "rounded-full border px-3 py-1 text-xs font-semibold outline-none focus-visible:ring-2 focus-visible:ring-destructive",
                  reason === rule
                    ? "border-destructive bg-destructive-surface text-destructive-strong"
                    : "border-border text-foreground hover:bg-hover"
                )}
              >
                {rule}
              </button>
            ))}
          </div>
          <textarea
            id="removal-reason"
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            maxLength={MAX_REASON}
            rows={3}
            placeholder="Explain which rule this review breaks."
            className="w-full resize-y rounded-xl border border-input bg-field px-3.5 py-2.5 text-[15px] text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-destructive focus-visible:ring-3 focus-visible:ring-destructive-border/40"
          />
          <p className="text-sm text-muted-foreground">
            The reviewer can see this reason.
          </p>
          <button
            type="submit"
            disabled={busy || !reason.trim()}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-destructive-solid font-bold text-white outline-none hover:bg-destructive-solid-hover focus-visible:ring-2 focus-visible:ring-destructive focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-destructive-border"
          >
            <Trash2Icon aria-hidden="true" className="size-4.5" />
            {busy ? "Removing..." : "Remove review"}
          </button>
        </form>
      )}
    </div>
  )
}
