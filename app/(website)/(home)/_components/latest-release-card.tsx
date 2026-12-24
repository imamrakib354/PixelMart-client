import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { ProductThumbnail } from "@/components/product/product-thumbnail"
import { SellerAvatar } from "@/components/product/seller-avatar"
import { HoverCard } from "@/components/shared/hover-card"
import { MotionArrow, MotionLink } from "@/components/shared/motion-link"
import { formatBdt, formatDate, formatFileSize } from "@/lib/format"
import { skipImageOptimizer } from "@/lib/image"
import type { HomeProduct } from "@/lib/types/productTypes"

// The two small previews lie on the picture and spread apart on hover.
const previewPlaces = [
  "-rotate-6 motion-safe:group-hover:-rotate-12 motion-safe:group-hover:-translate-x-2",
  "rotate-6 motion-safe:group-hover:rotate-12 motion-safe:group-hover:translate-x-1",
]

/** The newest product, written up like a release: picture, what's inside, price. */
export function LatestReleaseCard({ product }: { product: HomeProduct }) {
  const price = product.discountPricePaisa ?? product.pricePaisa
  const saved = product.pricePaisa - price
  const previews = product.previewImages
    .filter((url) => url !== product.thumbnailUrl)
    .slice(0, 2)
  const inside = [
    ["format", `.${product.fileType}`],
    ["size", product.fileSize ? formatFileSize(product.fileSize) : "-"],
    ["category", product.category.name],
  ]

  return (
    <HoverCard
      aria-labelledby="latest-release-name"
      lift={4}
      className="group flex h-full flex-col rounded-3xl border border-brand-border bg-white p-3 transition-shadow duration-200 hover:shadow-[0_28px_44px_-30px_rgb(16_37_53/0.45)]"
    >
      <div className="flex items-center justify-between gap-3 px-1.5 pt-0.5 pb-3">
        <p className="flex items-center gap-2 text-sm font-bold text-brand-teal">
          <span
            aria-hidden="true"
            className="size-2.5 rotate-45 bg-brand-teal"
          />
          Latest release
        </p>
        <time
          dateTime={product.createdAt}
          className="font-mono text-xs font-bold text-brand-steel"
        >
          {formatDate(product.createdAt)}
        </time>
      </div>

      <div className="relative flex lg:flex-1">
        <ProductThumbnail
          image={{ url: product.thumbnailUrl }}
          alt={`${product.name} preview`}
          sizes="(min-width: 1024px) 42vw, 100vw"
          className="relative aspect-[4/3] w-full rounded-2xl lg:aspect-auto lg:min-h-72"
        />
        <div aria-hidden="true" className="absolute right-4 bottom-4 flex">
          {previews.map((url, index) => (
            <span
              key={url}
              className={`relative -ml-5 block aspect-[4/3] w-24 overflow-hidden rounded-lg border-[3px] border-white shadow-lg transition-transform duration-300 sm:w-28 ${previewPlaces[index]}`}
            >
              <Image
                src={url}
                alt=""
                fill
                sizes="112px"
                unoptimized={skipImageOptimizer(url)}
                className="object-cover"
              />
            </span>
          ))}
        </div>
      </div>

      <div className="px-1.5 pt-4 pb-1.5">
        <h3
          id="latest-release-name"
          className="font-display text-2xl font-extrabold tracking-tight text-brand-midnight"
        >
          <Link
            href={`/products/${product.id}`}
            className="rounded-sm outline-none hover:text-brand-teal focus-visible:ring-2 focus-visible:ring-brand-teal"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 flex items-center gap-2 text-sm text-brand-steel">
          <SellerAvatar
            name={product.seller.name}
            image={product.seller.image}
            size={26}
          />
          by {product.seller.name}
        </p>
        <p className="mt-2.5 line-clamp-2 text-brand-steel">
          {product.shortDescription}
        </p>

        <dl className="mt-3.5 flex flex-wrap gap-x-6 gap-y-1.5 rounded-xl bg-brand-porcelain px-3.5 py-2.5 font-mono text-xs">
          {inside.map(([term, value]) => (
            <div key={term} className="min-w-0">
              <dt className="text-brand-steel">
                <span aria-hidden="true" className="font-bold text-emerald-700">
                  +{" "}
                </span>
                {term}
              </dt>
              <dd className="truncate font-bold text-brand-midnight">
                {value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="tabular-nums">
            <p className="flex items-baseline gap-2">
              <span className="font-display text-3xl font-extrabold tracking-tight text-brand-midnight">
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
          <MotionLink
            href={`/products/${product.id}`}
            pressScale={0.98}
            className="inline-flex h-12 items-center gap-2 rounded-lg bg-brand-teal px-6 font-semibold text-white transition-colors duration-150 outline-none hover:bg-brand-teal-hover focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
          >
            View details
            <MotionArrow>
              <ArrowRightIcon className="size-4" />
            </MotionArrow>
          </MotionLink>
        </div>
      </div>
    </HoverCard>
  )
}
