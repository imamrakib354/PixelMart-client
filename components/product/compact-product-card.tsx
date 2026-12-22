import Link from "next/link"
import { ShoppingCartIcon } from "lucide-react"

import { HoverCard } from "@/components/shared/hover-card"
import { PriceTag } from "@/components/product/price-tag"
import { ProductThumbnail } from "@/components/product/product-thumbnail"
import { RatingSummary } from "@/components/product/rating-summary"
import { SellerAvatar } from "@/components/product/seller-avatar"
import { formatCount } from "@/lib/format"
import type { PublicProduct } from "@/lib/types/productTypes"

/** Horizontal card for the Trending list: ranked thumbnail, seller, rating, sales and price. */
export function CompactProductCard({
  product,
  rank,
}: {
  product: PublicProduct
  rank: number
}) {
  const titleId = `trending-${product.id}-title`

  return (
    <HoverCard
      aria-labelledby={titleId}
      lift={3}
      className="relative flex h-full gap-3.5 rounded-xl border border-brand-border bg-white p-2.5 transition-[box-shadow,border-color] duration-200 ease-out focus-within:border-brand-teal/40 hover:border-brand-teal/40 hover:shadow-[0_8px_20px_-8px_rgb(16_37_53/0.16)]"
    >
      <div className="relative aspect-[3/2] w-[40%] max-w-[210px] min-w-[112px] shrink-0 self-center">
        <ProductThumbnail
          image={{ url: product.thumbnailUrl }}
          alt={`${product.name} preview`}
          sizes="(min-width: 1024px) 20vw, 40vw"
          className="absolute inset-0 rounded-lg"
        />
        <span className="absolute top-1.5 left-1.5 rounded-md bg-brand-teal px-2 py-0.5 text-xs font-bold text-white shadow-sm">
          <span className="sr-only">Rank </span>#{rank}
        </span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2 py-0.5 pr-1">
        <h3
          id={titleId}
          className="line-clamp-2 font-display text-[17px] leading-snug font-bold tracking-tight text-brand-midnight"
        >
          <Link
            href={`/products/${product.id}`}
            className="rounded-sm outline-none after:absolute after:inset-0 after:rounded-xl after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-brand-teal"
          >
            {product.name}
          </Link>
        </h3>

        <div className="flex items-center justify-between gap-2">
          <span className="flex min-w-0 items-center gap-2">
            <SellerAvatar
              name={product.seller.name}
              image={product.seller.image}
              size={24}
            />
            <span className="truncate text-sm text-brand-midnight">
              {product.seller.name}
            </span>
          </span>
          <RatingSummary
            average={product.averageRating}
            count={product.totalReviews}
          />
        </div>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-x-3 gap-y-2">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-brand-tint px-2.5 py-1 text-sm font-semibold text-brand-teal-hover tabular-nums">
            <ShoppingCartIcon aria-hidden="true" className="size-4" />
            {formatCount(product.totalSales)}{" "}
            {product.totalSales === 1 ? "sale" : "sales"}
          </span>
          <PriceTag
            pricePaisa={product.pricePaisa}
            effectivePricePaisa={
              product.discountPricePaisa ?? product.pricePaisa
            }
            className="justify-end"
          />
        </div>
      </div>
    </HoverCard>
  )
}
