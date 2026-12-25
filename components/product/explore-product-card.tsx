import Link from "next/link"
import { ArrowUpRightIcon } from "lucide-react"

import { HoverCard } from "@/components/shared/hover-card"
import { ProductThumbnail } from "@/components/product/product-thumbnail"
import { RatingSummary } from "@/components/product/rating-summary"
import { SellerAvatar } from "@/components/product/seller-avatar"
import { discountPercent, formatBdt } from "@/lib/format"
import type { PublicProduct } from "@/lib/types/productTypes"

/**
 * Explore grid card: 4:3 thumbnail with a discount badge, category and rating, name, seller,
 * and a price row with the View details button. Only "View details" opens the product.
 */
export function ExploreProductCard({ product }: { product: PublicProduct }) {
  const titleId = `explore-${product.id}-title`
  const price = product.discountPricePaisa ?? product.pricePaisa
  const percent = discountPercent(product.pricePaisa, price)

  return (
    <HoverCard
      aria-labelledby={titleId}
      lift={5}
      className="flex h-full flex-col rounded-2xl border border-border bg-card p-2.5 transition-[box-shadow,border-color] duration-200 ease-out focus-within:border-primary/50 hover:border-primary/40 hover:shadow-[0_18px_36px_-16px_rgb(var(--shadow-ink)/0.28)]"
    >
      <div className="relative">
        <ProductThumbnail
          image={{ url: product.thumbnailUrl }}
          alt={`${product.name} preview`}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="relative aspect-[4/3] rounded-xl"
        />
        {percent > 0 && (
          <span className="absolute top-3 left-3 rounded-full bg-brand-turquoise px-2.5 py-1 text-xs font-extrabold tracking-wide text-brand-midnight shadow-sm">
            {percent}% OFF
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 px-2 pt-4 pb-1.5">
        <div className="flex items-center justify-between gap-3">
          <p className="truncate text-sm font-semibold text-primary">
            {product.category.name}
          </p>
          <RatingSummary
            average={product.averageRating}
            count={product.totalReviews}
          />
        </div>

        <h3
          id={titleId}
          className="line-clamp-2 min-h-[3.25rem] font-display text-xl leading-snug font-bold tracking-tight text-foreground"
        >
          {product.name}
        </h3>

        <span className="flex min-w-0 items-center gap-2.5">
          <SellerAvatar
            name={product.seller.name}
            image={product.seller.image}
            size={30}
          />
          <span className="truncate text-[15px] text-foreground">
            {product.seller.name}
          </span>
        </span>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-border/70 pt-4">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className="sr-only">Price</span>
            <span className="font-display text-2xl leading-none font-extrabold tracking-tight text-foreground tabular-nums">
              {formatBdt(price)}
            </span>
            {product.discountPricePaisa !== null && (
              <>
                <span className="sr-only">Was</span>
                <s className="text-sm text-muted-foreground tabular-nums">
                  {formatBdt(product.pricePaisa)}
                </s>
              </>
            )}
          </div>

          <Link
            href={`/products/${product.id}`}
            aria-label={`View details: ${product.name}`}
            className="group/button inline-flex h-11 shrink-0 items-center gap-1.5 rounded-lg border-[1.5px] border-primary/40 px-4 text-sm font-semibold whitespace-nowrap text-primary transition-colors duration-150 outline-none hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:bg-primary-active"
          >
            View details
            <ArrowUpRightIcon
              aria-hidden="true"
              className="size-4 transition-transform duration-150 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
            />
          </Link>
        </div>
      </div>
    </HoverCard>
  )
}
