"use client"

import Link from "next/link"
import {
  ArrowRightIcon,
  CircleCheckIcon,
  DownloadIcon,
  InfoIcon,
  LockIcon,
  PencilLineIcon,
  ShoppingCartIcon,
  StoreIcon,
} from "lucide-react"
import { toast } from "react-toastify"

import type { ViewerState } from "../_lib/product-details"
import { formatDate } from "@/lib/format"

const primaryClass =
  "inline-flex h-13 w-full items-center justify-center gap-2.5 rounded-xl bg-brand-teal px-5 text-[17px] font-bold text-white shadow-[0_10px_22px_-10px_rgb(0_124_121/0.8)] transition-colors outline-none hover:bg-brand-teal-hover focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 active:bg-brand-teal-active disabled:cursor-not-allowed disabled:bg-brand-steel/40 disabled:shadow-none"
const secondaryClass =
  "inline-flex h-13 w-full items-center justify-center gap-2.5 rounded-xl border-2 border-brand-teal bg-white px-5 text-[17px] font-bold text-brand-teal-hover transition-colors outline-none hover:bg-brand-tint focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:border-brand-border disabled:text-brand-steel"
const noteClass =
  "flex items-center justify-center gap-2 text-sm text-brand-steel"

// The cart and downloads are designed but not connected yet.
const comingSoon = (what: string) => () =>
  toast.info(`${what} will be available soon.`)

/** Buy/cart buttons, or the owner, seller and staff versions, depending on who is viewing. */
export function PurchaseActions({
  state,
  productId,
  purchasedAt,
}: {
  state: ViewerState
  productId: string
  /** ISO date of the buyer's paid order, or null when they have not bought it. */
  purchasedAt: string | null
}) {
  const checkoutHref = `/checkout?ids=${productId}`
  // Guests sign in first: Buy now continues to checkout, the cart comes back to this product.
  const loginThen = (path: string) =>
    `/login?redirect=${encodeURIComponent(path)}`

  if (state === "guest") {
    return (
      <div className="space-y-3">
        <Link href={loginThen(checkoutHref)} className={primaryClass}>
          Buy now
          <ArrowRightIcon aria-hidden="true" className="size-5" />
        </Link>
        <Link
          href={loginThen(`/products/${productId}`)}
          className={secondaryClass}
        >
          <ShoppingCartIcon aria-hidden="true" className="size-5" />
          Add to cart
        </Link>
        <p className={noteClass}>
          <LockIcon aria-hidden="true" className="size-4" />
          Sign in to purchase. You will continue where you left off.
        </p>
      </div>
    )
  }

  if (state === "buyer") {
    return (
      <div className="space-y-3">
        <Link href={checkoutHref} className={primaryClass}>
          Buy now
          <ArrowRightIcon aria-hidden="true" className="size-5" />
        </Link>
        <button
          type="button"
          onClick={comingSoon("The cart")}
          className={secondaryClass}
        >
          <ShoppingCartIcon aria-hidden="true" className="size-5" />
          Add to cart
        </button>
      </div>
    )
  }

  if (state === "purchased" || state === "reviewed") {
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-3 rounded-xl bg-brand-tint px-4 py-3.5">
          <CircleCheckIcon
            aria-hidden="true"
            className="size-6 shrink-0 text-brand-teal"
          />
          <div>
            <p className="font-display text-lg leading-tight font-bold text-brand-midnight">
              You own this product
            </p>
            {purchasedAt && (
              <p className="text-sm text-brand-steel">
                Purchased on {formatDate(purchasedAt)}
              </p>
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={comingSoon("Downloads")}
          className={primaryClass}
        >
          <DownloadIcon aria-hidden="true" className="size-5" />
          Download file
        </button>
        <Link
          href={state === "purchased" ? "#write-review" : "#my-review"}
          className={secondaryClass}
        >
          <PencilLineIcon aria-hidden="true" className="size-5" />
          {state === "purchased" ? "Write a review" : "Edit your review"}
        </Link>
      </div>
    )
  }

  if (state === "own") {
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-3 rounded-xl bg-brand-tint px-4 py-3.5">
          <StoreIcon
            aria-hidden="true"
            className="size-6 shrink-0 text-brand-teal"
          />
          <div>
            <p className="font-display text-lg leading-tight font-bold text-brand-midnight">
              This is your product
            </p>
            <p className="text-sm text-brand-steel">
              Sellers cannot buy or review their own products.
            </p>
          </div>
        </div>
        <Link href="/dashboard/seller/products" className={secondaryClass}>
          Manage your products
          <ArrowRightIcon aria-hidden="true" className="size-5" />
        </Link>
      </div>
    )
  }

  // Another seller or an admin.
  return (
    <div className="space-y-3">
      <button type="button" disabled className={primaryClass}>
        Buy now
      </button>
      <button type="button" disabled className={secondaryClass}>
        <ShoppingCartIcon aria-hidden="true" className="size-5" />
        Add to cart
      </button>
      <p className={noteClass}>
        <InfoIcon aria-hidden="true" className="size-4" />
        Only buyer accounts can purchase products.
      </p>
    </div>
  )
}
