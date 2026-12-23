"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import useEmblaCarousel from "embla-carousel-react"
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  BadgeCheckIcon,
  StarIcon,
} from "lucide-react"

import { SectionHeader } from "./section-header"
import { SellerAvatar } from "@/components/product/seller-avatar"
import { formatBdt, formatDate } from "@/lib/format"
import { skipImageOptimizer } from "@/lib/image"
import { cn } from "@/lib/utils"
import type { ReviewedProduct } from "../_lib/home"

const arrowClass =
  "inline-flex size-11 items-center justify-center rounded-full border border-brand-border bg-white text-brand-midnight transition-colors duration-150 outline-none hover:border-brand-teal hover:text-brand-teal focus-visible:ring-2 focus-visible:ring-brand-teal"

/** Review slider that goes round: swipe it, or use the arrows. The next review peeks in. */
export function ReviewsSlider({ products }: { products: ReviewedProduct[] }) {
  const [viewport, slider] = useEmblaCarousel({ loop: true, align: "start" })
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!slider) return
    const showCurrent = () => setCurrent(slider.selectedScrollSnap())
    slider.on("select", showCurrent).on("reInit", showCurrent)
    return () => {
      slider.off("select", showCurrent).off("reInit", showCurrent)
    }
  }, [slider])

  // With only two reviews there is nothing to loop, so jump to the other end instead.
  function previous() {
    if (!slider) return
    if (slider.canScrollPrev()) slider.scrollPrev()
    else slider.scrollTo(products.length - 1)
  }

  function next() {
    if (!slider) return
    if (slider.canScrollNext()) slider.scrollNext()
    else slider.scrollTo(0)
  }

  return (
    <>
      <SectionHeader
        id="buyer-reviews-heading"
        title="What buyers say"
        subtitle="Only people with a verified purchase can review."
      >
        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={previous}
            aria-label="Previous review"
            className={arrowClass}
          >
            <ArrowLeftIcon aria-hidden="true" className="size-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next review"
            className={arrowClass}
          >
            <ArrowRightIcon aria-hidden="true" className="size-5" />
          </button>
        </div>
      </SectionHeader>

      <div ref={viewport} className="mt-8 overflow-hidden">
        {/* Slides are spaced with margins: a flex gap would be lost where the loop joins. */}
        <ul aria-label="Buyer reviews" className="flex touch-pan-y">
          {products.map((product) => {
            const { review } = product
            return (
              <li
                key={product.id}
                className="mr-5 grid w-[88%] shrink-0 grid-cols-1 gap-5 rounded-3xl border border-brand-border bg-white p-3 md:grid-cols-[2fr_3fr] md:gap-10 lg:w-[82%]"
              >
                <Link
                  href={`/products/${product.id}`}
                  className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-brand-tint outline-none focus-visible:ring-2 focus-visible:ring-brand-teal md:aspect-auto md:min-h-80"
                >
                  <Image
                    src={product.thumbnailUrl}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 33vw, 88vw"
                    unoptimized={skipImageOptimizer(product.thumbnailUrl)}
                    className="object-cover"
                  />
                  <span className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-xl bg-white px-3.5 py-2.5 text-sm">
                    <span className="truncate font-bold text-brand-midnight">
                      {product.name}
                    </span>
                    <span className="flex shrink-0 items-center gap-1 font-semibold text-brand-teal">
                      {formatBdt(
                        product.discountPricePaisa ?? product.pricePaisa
                      )}
                      <ArrowUpRightIcon aria-hidden="true" className="size-4" />
                    </span>
                  </span>
                </Link>

                <figure className="flex flex-col justify-center px-2 pb-3 md:py-6 md:pr-10 md:pl-0">
                  <span
                    role="img"
                    aria-label={`${review.rating} out of 5 stars`}
                    className="flex gap-1"
                  >
                    {[1, 2, 3, 4, 5].map((star) => (
                      <StarIcon
                        key={star}
                        aria-hidden="true"
                        className={cn(
                          "size-5 text-brand-rating",
                          star <= review.rating && "fill-brand-rating"
                        )}
                      />
                    ))}
                  </span>
                  <blockquote className="mt-4 line-clamp-5 font-display text-xl leading-relaxed font-bold tracking-tight text-brand-midnight lg:text-2xl">
                    “{review.comment}”
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <SellerAvatar
                      name={review.reviewer.name}
                      image={review.reviewer.image}
                      size={46}
                    />
                    <span>
                      <span className="block font-bold text-brand-midnight">
                        {review.reviewer.name}
                      </span>
                      {review.createdAt && (
                        <span className="flex items-center gap-1.5 text-sm text-brand-steel">
                          <BadgeCheckIcon
                            aria-hidden="true"
                            className="size-4 text-brand-teal"
                          />
                          Verified purchase · {formatDate(review.createdAt)}
                        </span>
                      )}
                    </span>
                  </figcaption>
                </figure>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="mt-5 flex items-center gap-2" aria-hidden="true">
        {products.map((product, index) => (
          <span
            key={product.id}
            className={cn(
              "h-1 rounded-full transition-all duration-300",
              index === current ? "w-16 bg-brand-teal" : "w-8 bg-brand-border"
            )}
          />
        ))}
        <span className="ml-2 text-sm font-bold text-brand-steel tabular-nums">
          {current + 1} / {products.length}
        </span>
      </div>
    </>
  )
}
