"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowRightIcon,
  CircleCheckIcon,
  InfoIcon,
  LockIcon,
  PencilLineIcon,
  StoreIcon,
} from "lucide-react"
import { toast } from "react-toastify"

import type { ViewerState } from "../_lib/product-details"
import { PixelCart } from "@/components/icons/pixel-icons"
import { DownloadButton } from "@/components/product/download-button"
import { addToCart } from "@/lib/actions/cart"
import { formatDate } from "@/lib/format"

const primaryClass =
  "inline-flex h-13 w-full items-center justify-center gap-2.5 rounded-lg bg-primary px-5 text-base font-semibold text-primary-foreground transition-colors outline-none hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:bg-primary-active disabled:cursor-not-allowed disabled:bg-muted-foreground/40 disabled:shadow-none"
const secondaryClass =
  "inline-flex h-13 w-full items-center justify-center gap-2.5 rounded-lg border-2 border-primary bg-card px-5 text-base font-semibold text-accent-foreground transition-colors outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:border-border disabled:text-muted-foreground"
const noteClass =
  "flex items-center justify-center gap-2 text-sm text-muted-foreground"

/** Buy/cart buttons, or the owner, seller and staff versions, depending on who is viewing. */
export function PurchaseActions({
  state,
  inCart,
  productId,
  name,
  fileType,
  purchasedAt,
}: {
  state: ViewerState
  /** The product is already in the buyer's cart. */
  inCart: boolean
  productId: string
  name: string
  fileType: string
  /** ISO date of the buyer's paid order, or null when they have not bought it. */
  purchasedAt: string | null
}) {
  const router = useRouter()
  const [adding, setAdding] = useState(false)
  const checkoutHref = `/checkout?ids=${productId}`
  // Guests sign in first: Buy now continues to checkout, the cart comes back to this product.
  const loginThen = (path: string) =>
    `/login?redirect=${encodeURIComponent(path)}`

  async function handleAddToCart() {
    setAdding(true)
    const { error } = await addToCart(productId)
    setAdding(false)
    if (error) return toast.error(error)
    toast.success("Added to your cart.")
    router.refresh()
  }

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
          <PixelCart aria-hidden="true" className="size-6 pixel-bright" />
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
        {inCart ? (
          <Link href="/dashboard/buyer/cart" className={secondaryClass}>
            <PixelCart aria-hidden="true" className="size-6 pixel-bright" />
            In your cart. View cart
          </Link>
        ) : (
          <button
            type="button"
            disabled={adding}
            onClick={handleAddToCart}
            className={secondaryClass}
          >
            <PixelCart aria-hidden="true" className="size-6 pixel-bright" />
            {adding ? "Adding..." : "Add to cart"}
          </button>
        )}
      </div>
    )
  }

  if (state === "purchased" || state === "reviewed" || state === "removed") {
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-3 rounded-xl bg-accent px-4 py-3.5">
          <CircleCheckIcon
            aria-hidden="true"
            className="size-6 shrink-0 text-primary"
          />
          <div>
            <p className="font-display text-lg leading-tight font-bold text-foreground">
              You own this product
            </p>
            {purchasedAt && (
              <p className="text-sm text-muted-foreground">
                Purchased on {formatDate(purchasedAt)}
              </p>
            )}
          </div>
        </div>
        <DownloadButton
          productId={productId}
          name={name}
          fileType={fileType}
          label="Download file"
          className={primaryClass}
        />
        {state !== "removed" && (
          <Link href="#write-review" className={secondaryClass}>
            <PencilLineIcon aria-hidden="true" className="size-5" />
            {state === "purchased" ? "Write a review" : "Edit your review"}
          </Link>
        )}
      </div>
    )
  }

  if (state === "own") {
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-3 rounded-xl bg-accent px-4 py-3.5">
          <StoreIcon
            aria-hidden="true"
            className="size-6 shrink-0 text-primary"
          />
          <div>
            <p className="font-display text-lg leading-tight font-bold text-foreground">
              This is your product
            </p>
            <p className="text-sm text-muted-foreground">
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
        <PixelCart aria-hidden="true" className="size-6" />
        Add to cart
      </button>
      <p className={noteClass}>
        <InfoIcon aria-hidden="true" className="size-4" />
        Only buyer accounts can purchase products.
      </p>
    </div>
  )
}
