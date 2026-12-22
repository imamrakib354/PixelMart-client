import Link from "next/link"

import { HoverCard } from "@/components/shared/hover-card"
import { MotionLink } from "@/components/shared/motion-link"
import { PriceTag } from "@/components/product/price-tag"
import { ProductThumbnail } from "@/components/product/product-thumbnail"
import { RatingSummary } from "@/components/product/rating-summary"
import { SellerAvatar } from "@/components/product/seller-avatar"
import type { PublicProduct } from "@/lib/types/productTypes"

/** Full product card for the Featured grid: 4:3 thumbnail, details, and a View details button. */
export function ProductCard({
  product,
  priority = false,
}: {
  product: PublicProduct
  priority?: boolean
}) {
  const href = `/products/${product.id}`
  const titleId = `product-${product.id}-title`

  return (
    <HoverCard
      aria-labelledby={titleId}
      lift={4}
      className="relative flex h-full flex-col rounded-xl border border-brand-border bg-white p-2.5 transition-[box-shadow,border-color] duration-200 ease-out focus-within:border-brand-teal/40 hover:border-brand-teal/40 hover:shadow-[0_8px_20px_-8px_rgb(16_37_53/0.16)]"
    >
      <ProductThumbnail
        image={{ url: product.thumbnailUrl }}
        alt={`${product.name} preview`}
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        priority={priority}
        className="relative aspect-[4/3] rounded-lg"
      />

      <div className="flex flex-1 flex-col gap-2.5 px-2 pt-3.5 pb-1.5">
        <p className="text-sm text-brand-steel">{product.category.name}</p>

        <h3
          id={titleId}
          className="line-clamp-2 min-h-[3.1rem] font-display text-lg leading-snug font-bold tracking-tight text-brand-midnight"
        >
          {/* The ::after overlay makes the whole card clickable; the button below stays above it. */}
          <Link
            href={href}
            className="rounded-sm outline-none after:absolute after:inset-0 after:rounded-xl after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-brand-teal"
          >
            {product.name}
          </Link>
        </h3>

        <div className="flex items-center justify-between gap-3">
          <span className="flex min-w-0 items-center gap-2">
            <SellerAvatar
              name={product.seller.name}
              image={product.seller.image}
              size={28}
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

        <PriceTag
          pricePaisa={product.pricePaisa}
          effectivePricePaisa={product.discountPricePaisa ?? product.pricePaisa}
          className="min-h-6"
        />

        <MotionLink
          href={href}
          aria-label={`View details: ${product.name}`}
          pressScale={0.98}
          className="relative z-10 mt-auto inline-flex h-11 w-full items-center justify-center rounded-lg border-[1.5px] border-brand-teal bg-white text-[15px] font-semibold text-brand-teal transition-colors duration-150 outline-none hover:bg-brand-tint hover:text-brand-teal-hover focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 focus-visible:ring-offset-white active:bg-brand-tint-hover"
        >
          View details
        </MotionLink>
      </div>
    </HoverCard>
  )
}
