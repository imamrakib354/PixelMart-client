import Link from "next/link"
import {
  ArrowUpRightIcon,
  BadgeCheckIcon,
  InfinityIcon,
  ShieldCheckIcon,
  ZapIcon,
} from "lucide-react"

import { PurchaseActions } from "./purchase-actions"
import { Stars } from "@/components/product/stars"
import type { ViewerState } from "../_lib/product-details"
import { SellerAvatar } from "@/components/product/seller-avatar"
import { formatBdt, formatCount } from "@/lib/format"
import type { ProductDetails } from "@/lib/types/productTypes"

const perks = [
  { icon: ZapIcon, text: "Instant download after payment" },
  { icon: InfinityIcon, text: "Lifetime access to your files" },
  { icon: ShieldCheckIcon, text: "Reviewed and approved by PixelMart" },
]

/** Right-hand card: category, name, rating, short description, seller, price and actions. */
export function PurchasePanel({
  product,
  state,
  purchasedAt,
}: {
  product: ProductDetails
  state: ViewerState
  purchasedAt: string | null
}) {
  const price = product.discountPricePaisa ?? product.pricePaisa
  const saving = product.pricePaisa - price
  const owned =
    state === "purchased" || state === "reviewed" || state === "removed"

  return (
    <section
      aria-labelledby="product-name"
      className="rounded-3xl border border-brand-border bg-white p-5 shadow-[0_18px_40px_-28px_rgb(16_37_53/0.35)] sm:p-7"
    >
      <Link
        href={`/products?category=${product.category.slug}`}
        className="inline-flex rounded-full bg-brand-tint px-3 py-1 text-sm font-semibold text-brand-teal-hover outline-none hover:bg-brand-tint-hover focus-visible:ring-2 focus-visible:ring-brand-teal"
      >
        {product.category.name}
      </Link>
      <h1
        id="product-name"
        className="mt-3 font-display text-3xl leading-tight font-extrabold tracking-[-0.02em] text-brand-midnight sm:text-[38px]"
      >
        {product.name}
      </h1>

      {product.totalReviews > 0 ? (
        <a
          href="#reviews"
          className="mt-3 inline-flex items-center gap-2 rounded-sm text-[15px] outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
        >
          <Stars value={product.averageRating} className="size-[18px]" />
          <span className="font-bold text-brand-midnight tabular-nums">
            {product.averageRating.toFixed(1)}
          </span>
          <span className="text-brand-steel underline underline-offset-4 hover:text-brand-midnight">
            {formatCount(product.totalReviews)}{" "}
            {product.totalReviews === 1 ? "review" : "reviews"}
          </span>
        </a>
      ) : (
        <p className="mt-3 text-[15px] text-brand-steel">No reviews yet</p>
      )}

      <p className="mt-4 text-[17px] leading-relaxed text-brand-midnight/85">
        {product.shortDescription}
      </p>

      <div className="mt-5 flex items-center gap-3 rounded-2xl border border-brand-border/70 bg-brand-porcelain/60 p-3">
        <SellerAvatar
          name={product.seller.name}
          image={product.seller.image}
          size={48}
        />
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1.5 truncate font-semibold text-brand-midnight">
            {product.seller.name}
            <BadgeCheckIcon
              aria-label="Approved seller"
              className="size-4 shrink-0 text-brand-teal"
            />
          </p>
          <p className="text-sm text-brand-steel">
            {product.seller.products}{" "}
            {product.seller.products === 1 ? "product" : "products"}
          </p>
        </div>
        {/* There is no public seller page yet: Explore can search by seller name. */}
        <Link
          href={`/products?search=${encodeURIComponent(product.seller.name)}`}
          className="inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-1.5 text-sm font-semibold text-brand-teal outline-none hover:bg-white hover:text-brand-teal-hover focus-visible:ring-2 focus-visible:ring-brand-teal"
        >
          View products
          <ArrowUpRightIcon aria-hidden="true" className="size-4" />
        </Link>
      </div>

      {!owned && (
        <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="sr-only">Price</span>
          <span className="font-display text-[40px] leading-none font-extrabold tracking-tight text-brand-midnight tabular-nums">
            {formatBdt(price)}
          </span>
          {saving > 0 && (
            <>
              <span className="sr-only">Regular price</span>
              <s className="text-xl text-brand-steel tabular-nums">
                {formatBdt(product.pricePaisa)}
              </s>
              <span className="rounded-full bg-brand-turquoise/25 px-3 py-1 text-sm font-bold text-brand-teal-hover">
                Save {formatBdt(saving)}
              </span>
            </>
          )}
        </div>
      )}

      <div className="mt-6">
        <PurchaseActions
          state={state}
          productId={product.id}
          name={product.name}
          fileType={product.fileType}
          purchasedAt={purchasedAt}
        />
      </div>

      <ul className="mt-6 space-y-2.5 border-t border-brand-border/70 pt-5">
        {perks.map(({ icon: Icon, text }) => (
          <li
            key={text}
            className="flex items-center gap-3 text-[15px] text-brand-midnight"
          >
            <span className="inline-flex size-8 items-center justify-center rounded-lg bg-brand-tint text-brand-teal">
              <Icon aria-hidden="true" className="size-4" />
            </span>
            {text}
          </li>
        ))}
      </ul>
    </section>
  )
}
