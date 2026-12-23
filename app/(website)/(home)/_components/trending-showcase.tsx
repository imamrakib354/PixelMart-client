"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { ArrowRightIcon, ShieldCheckIcon } from "lucide-react"
import { m, useInView, useReducedMotion } from "motion/react"

import { RatingSummary } from "@/components/product/rating-summary"
import { SellerAvatar } from "@/components/product/seller-avatar"
import { MotionArrow, MotionLink } from "@/components/shared/motion-link"
import { formatBdt, formatCount, formatFileSize } from "@/lib/format"
import { skipImageOptimizer } from "@/lib/image"
import { cn } from "@/lib/utils"
import type { TrendingProduct } from "../_lib/home"

const SECONDS_EACH = 6

const salesText = (count: number) =>
  `${formatCount(count)} ${count === 1 ? "sale" : "sales"}`

/**
 * Detailed card on the left, ranked list on the right. The list moves on by itself until the visitor
 * picks a row; it waits while the pointer or keyboard focus is inside, and never moves for people who
 * prefer reduced motion.
 */
export function TrendingShowcase({
  products,
}: {
  products: TrendingProduct[]
}) {
  const [active, setActive] = useState(0)
  const [image, setImage] = useState(0)
  const [picked, setPicked] = useState(false)
  const [paused, setPaused] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const inView = useInView(box, { amount: 0.4 })
  const reducedMotion = useReducedMotion()
  const auto =
    inView && !picked && !paused && !reducedMotion && products.length > 1

  useEffect(() => {
    if (!auto) return
    const timer = setTimeout(() => {
      setActive((current) => (current + 1) % products.length)
      setImage(0)
    }, SECONDS_EACH * 1000)
    return () => clearTimeout(timer)
  }, [auto, active, products.length])

  const product = products[active] ?? products[0]
  const images = [
    ...new Set([product.thumbnailUrl, ...product.previewImages]),
  ].slice(0, 4)
  const shown = images[image] ?? images[0]
  const price = product.discountPricePaisa ?? product.pricePaisa
  const topSales = Math.max(1, ...products.map((item) => item.monthSales))
  const facts = [
    ["Format", product.fileType.toUpperCase()],
    ["File size", product.fileSize ? formatFileSize(product.fileSize) : "-"],
    ["This month", salesText(product.monthSales)],
    ["Delivery", "Instant"],
  ]

  return (
    <div
      ref={box}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-6"
    >
      <m.article
        key={product.id}
        initial={{ opacity: 0.35 }}
        animate={{ opacity: 1 }}
        aria-label={product.name}
        className="flex flex-col rounded-3xl border border-brand-border bg-white p-3 sm:p-4"
      >
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-brand-tint">
          <Image
            src={shown}
            alt={`${product.name} preview ${image + 1}`}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            unoptimized={skipImageOptimizer(shown)}
            className="object-cover"
          />
          <span className="absolute top-3 left-3 rounded-lg bg-brand-teal px-3 py-1 font-display text-sm font-extrabold text-white">
            No. {active + 1}
          </span>
        </div>

        {images.length > 1 && (
          <ul className="mt-2.5 flex gap-2.5">
            {images.map((url, index) => (
              <li key={url}>
                <button
                  type="button"
                  onClick={() => {
                    setImage(index)
                    setPicked(true)
                  }}
                  aria-label={`Show preview ${index + 1}`}
                  aria-pressed={index === image}
                  className="relative block h-14 w-20 overflow-hidden rounded-lg border-2 border-transparent opacity-60 transition outline-none hover:opacity-100 focus-visible:ring-2 focus-visible:ring-brand-teal aria-pressed:border-brand-teal aria-pressed:opacity-100"
                >
                  <Image
                    src={url}
                    alt=""
                    fill
                    sizes="80px"
                    unoptimized={skipImageOptimizer(url)}
                    className="object-cover"
                  />
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-1 flex-col px-1 pt-4 sm:px-2">
          <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
            <div className="min-w-0">
              <h3 className="font-display text-2xl font-extrabold tracking-tight text-brand-midnight">
                {product.name}
              </h3>
              <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-brand-steel">
                <span className="flex items-center gap-2">
                  <SellerAvatar
                    name={product.seller.name}
                    image={product.seller.image}
                    size={26}
                  />
                  by {product.seller.name}
                </span>
                <RatingSummary
                  average={product.averageRating}
                  count={product.totalReviews}
                />
              </p>
            </div>
            <p className="flex items-baseline gap-2 tabular-nums">
              <span className="font-display text-3xl font-extrabold tracking-tight text-brand-midnight">
                {formatBdt(price)}
              </span>
              {price < product.pricePaisa && (
                <s className="text-sm text-brand-steel">
                  {formatBdt(product.pricePaisa)}
                </s>
              )}
            </p>
          </div>

          <p className="mt-3 line-clamp-2 text-brand-steel">
            {product.shortDescription}
          </p>

          <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-brand-border bg-brand-border sm:grid-cols-4">
            {facts.map(([term, value]) => (
              <div key={term} className="bg-white px-3 py-2.5">
                <dt className="text-xs text-brand-steel">{term}</dt>
                <dd className="text-sm font-bold text-brand-midnight">
                  {value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-4 pb-1">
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
            <p className="flex items-center gap-2 text-sm text-brand-steel">
              <ShieldCheckIcon aria-hidden="true" className="size-4" />
              Files unlock after the payment is verified
            </p>
          </div>
        </div>
      </m.article>

      <ol className="flex flex-col gap-3">
        {products.map((item, index) => (
          <li key={item.id} className="flex flex-1">
            <button
              type="button"
              onClick={() => {
                setActive(index)
                setImage(0)
                setPicked(true)
              }}
              aria-pressed={index === active}
              className="relative flex w-full items-center gap-3 overflow-hidden rounded-2xl border border-brand-border bg-white/60 p-3 text-left transition-colors duration-150 outline-none hover:bg-white focus-visible:ring-2 focus-visible:ring-brand-teal aria-pressed:border-brand-teal aria-pressed:bg-white sm:gap-4 sm:px-4"
            >
              <span
                className={cn(
                  "w-6 shrink-0 text-center font-display text-2xl font-extrabold",
                  index === active ? "text-brand-teal" : "text-brand-steel/60"
                )}
              >
                {index + 1}
              </span>
              <span className="relative block h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-brand-tint sm:w-24">
                <Image
                  src={item.thumbnailUrl}
                  alt=""
                  fill
                  sizes="96px"
                  unoptimized={skipImageOptimizer(item.thumbnailUrl)}
                  className="object-cover"
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold text-brand-midnight">
                  {item.name}
                </span>
                <span className="block truncate text-xs text-brand-steel">
                  {item.category.name} · .{item.fileType}
                </span>
                {/* How this product's sales compare with the best seller. */}
                <span
                  aria-hidden="true"
                  className="mt-2 block h-1 rounded-full bg-brand-tint-hover"
                >
                  <span
                    className="block h-full rounded-full bg-brand-teal"
                    style={{ width: `${(item.monthSales / topSales) * 100}%` }}
                  />
                </span>
              </span>
              <span className="shrink-0 text-right tabular-nums">
                <span className="block font-bold text-brand-midnight">
                  {formatBdt(item.discountPricePaisa ?? item.pricePaisa)}
                </span>
                <span className="block text-xs text-brand-steel">
                  {salesText(item.monthSales)}
                </span>
              </span>
              {auto && index === active && (
                <m.span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-[3px] w-full origin-left bg-brand-turquoise"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: SECONDS_EACH, ease: "linear" }}
                />
              )}
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}
