import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { SellerAvatar } from "@/components/product/seller-avatar"
import { HoverCard, HoverZoom } from "@/components/shared/hover-card"
import { MotionArrow } from "@/components/shared/motion-link"
import { formatCount } from "@/lib/format"
import type { FeaturedSellerData } from "@/lib/types/product"

/** Creator tile: decorative cover, overlapping circular photo, name, product count, profile link. */
export function CreatorCard({ creator }: { creator: FeaturedSellerData }) {
  const nameId = `creator-${creator.sellerId}-name`
  const count = creator.publicProductCount

  return (
    <HoverCard
      aria-labelledby={nameId}
      lift={3}
      className="relative flex h-full flex-col overflow-hidden rounded-xl border border-brand-border bg-white transition-[box-shadow,border-color] duration-200 ease-out focus-within:border-brand-teal/40 hover:border-brand-teal/40 hover:shadow-[0_8px_20px_-8px_rgb(16_37_53/0.16)]"
    >
      <div className="relative h-28 overflow-hidden bg-brand-tint sm:h-32">
        <HoverZoom scale={1.03} className="absolute inset-0">
          <Image
            src={creator.coverImage}
            alt=""
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            unoptimized={creator.coverImage.endsWith(".svg")}
            className="object-cover"
          />
        </HoverZoom>
      </div>

      <div className="flex flex-1 flex-col items-center px-4 pb-5 text-center">
        {/* Minimal avatar scale (1.05) on card hover; the ring and shadow scale with it. */}
        <HoverZoom scale={1.05} className="-mt-11 rounded-full">
          <SellerAvatar
            name={creator.displayName}
            image={creator.image}
            size={88}
            className="bg-white ring-4 ring-white drop-shadow-sm"
          />
        </HoverZoom>
        <h3
          id={nameId}
          className="mt-3 font-display text-xl font-bold tracking-tight text-brand-midnight"
        >
          {creator.displayName}
        </h3>
        <p className="mt-1 text-base text-brand-steel tabular-nums">
          {formatCount(count)} published {count === 1 ? "product" : "products"}
        </p>
        {/* Plain Link on purpose: its ::after overlay must not sit inside a transformed element. */}
        <Link
          href={`/sellers/${creator.storeSlug}`}
          className="mt-auto inline-flex items-center gap-1.5 rounded-sm pt-4 font-semibold text-brand-teal transition-colors duration-150 outline-none after:absolute after:inset-0 after:rounded-xl after:content-[''] hover:text-brand-teal-hover focus-visible:after:ring-2 focus-visible:after:ring-brand-teal"
        >
          View profile
          <MotionArrow>
            <ArrowRightIcon className="size-4" />
          </MotionArrow>
          <span className="sr-only">of {creator.displayName}</span>
        </Link>
      </div>
    </HoverCard>
  )
}
