import Image from "next/image"
import Link from "next/link"

import { RatingSummary } from "@/components/product/rating-summary"
import { SellerAvatar } from "@/components/product/seller-avatar"
import { HoverCard } from "@/components/shared/hover-card"
import { formatBdt } from "@/lib/format"
import { skipImageOptimizer } from "@/lib/image"
import type { HomeProduct } from "@/lib/types/productTypes"

const imageSizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"

/** Featured card: hovering shows the next preview image; only "View details" opens the product. */
export function FeaturedCard({ product }: { product: HomeProduct }) {
  const titleId = `featured-${product.id}-title`
  const price = product.discountPricePaisa ?? product.pricePaisa
  const saved = product.pricePaisa - price
  const preview = product.previewImages.find(
    (url) => url !== product.thumbnailUrl
  )

  return (
    <HoverCard
      aria-labelledby={titleId}
      lift={6}
      className="group relative flex h-full flex-col rounded-2xl border border-brand-border bg-white p-2.5 transition-[box-shadow,border-color] duration-200 ease-out focus-within:border-brand-teal hover:border-brand-teal hover:shadow-[0_24px_40px_-26px_rgb(16_37_53/0.45)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-brand-tint">
        <Image
          src={product.thumbnailUrl}
          alt={`${product.name} preview`}
          fill
          sizes={imageSizes}
          unoptimized={skipImageOptimizer(product.thumbnailUrl)}
          className="object-cover"
        />
        {preview && (
          <Image
            src={preview}
            alt=""
            fill
            sizes={imageSizes}
            unoptimized={skipImageOptimizer(preview)}
            className="object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        )}
        <span className="absolute bottom-0 left-0 rounded-tr-xl bg-white py-1.5 pr-3.5 pl-2.5 font-mono text-xs font-bold text-brand-teal">
          .{product.fileType}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-2 pt-3.5 pb-1">
        <div className="flex items-center justify-between gap-3 text-sm text-brand-steel">
          <span className="truncate">{product.category.name}</span>
          <RatingSummary
            average={product.averageRating}
            count={product.totalReviews}
          />
        </div>

        <h3
          id={titleId}
          className="mt-2 line-clamp-2 font-display text-xl leading-snug font-bold tracking-tight text-brand-midnight"
        >
          {product.name}
        </h3>

        <p className="mt-2.5 mb-3.5 flex items-center gap-2 text-sm text-brand-steel">
          <SellerAvatar
            name={product.seller.name}
            image={product.seller.image}
            size={28}
          />
          <span className="truncate">{product.seller.name}</span>
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-dashed border-brand-border pt-3">
          <div className="min-h-12">
            <p className="flex flex-wrap items-baseline gap-x-2 tabular-nums">
              <span className="font-display text-2xl font-extrabold tracking-tight text-brand-midnight">
                {formatBdt(price)}
              </span>
              {saved > 0 && (
                <s className="text-sm text-brand-steel">
                  <span className="sr-only">Was </span>
                  {formatBdt(product.pricePaisa)}
                </s>
              )}
            </p>
            {saved > 0 && (
              <p className="text-xs font-semibold text-brand-teal">
                You save {formatBdt(saved)}
              </p>
            )}
          </div>
          <Link
            href={`/products/${product.id}`}
            className="shrink-0 rounded-lg border-[1.5px] border-brand-teal/40 px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-brand-teal transition-colors duration-150 outline-none hover:border-brand-teal hover:bg-brand-teal hover:text-white focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
          >
            View details
            <span className="sr-only">: {product.name}</span>
          </Link>
        </div>
      </div>
    </HoverCard>
  )
}
