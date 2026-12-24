import Image from "next/image"
import Link from "next/link"

import { HeroCard } from "./hero-motion"
import { formatBdt } from "@/lib/format"
import { skipImageOptimizer } from "@/lib/image"
import { cn } from "@/lib/utils"
import { getHeroProducts } from "../_lib/home"

// Phones and tablets: a row of overlapping cards. From lg: one card in every corner of the banner.
const places = [
  "-rotate-6 lg:top-[3%] lg:left-[-2.5%] lg:rotate-[10deg]",
  "rotate-3 lg:bottom-[-5%] lg:left-[-1.5%] lg:-rotate-[9deg]",
  "-rotate-3 lg:top-[3%] lg:right-[-2.5%] lg:-rotate-[9deg]",
  "rotate-6 lg:right-[-1.5%] lg:bottom-[-5%] lg:rotate-[9deg]",
]

/** Four products around the banner: the buyer's own picks, or popular products for everyone else. */
export async function HeroProducts() {
  const products = await getHeroProducts()

  return (
    <ul
      aria-label="Suggested products"
      className="mt-10 -mb-6 flex justify-center lg:m-0 lg:block"
    >
      {products.map((product, index) => (
        <HeroCard
          key={product.id}
          index={index}
          fromLeft={index < 2}
          className={cn(
            "relative -mx-3 w-[36%] max-w-60 shrink-0 transition-[rotate] duration-200 ease-out focus-within:z-10 hover:z-10 hover:rotate-0 lg:absolute lg:mx-0 lg:w-[23.5vw] lg:max-w-[400px]",
            places[index]
          )}
        >
          <Link
            href={`/products/${product.id}`}
            className="group relative block aspect-[4/3] overflow-hidden rounded-xl bg-brand-midnight shadow-[0_24px_50px_-12px_rgb(0_0_0/0.65)] ring-1 ring-white/25 outline-none focus-visible:ring-4 focus-visible:ring-brand-turquoise lg:rounded-2xl"
          >
            <Image
              src={product.thumbnailUrl}
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 24vw, 36vw"
              unoptimized={skipImageOptimizer(product.thumbnailUrl)}
              className="object-cover"
            />
            {/* Name and price on hover; the side padding keeps them clear of the screen edge. */}
            <span className="absolute inset-x-0 bottom-0 hidden items-center justify-between gap-3 bg-brand-midnight/90 px-[calc(2.5vw+12px)] py-3 text-sm font-semibold text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 lg:flex">
              <span className="truncate">{product.name}</span>
              <span className="shrink-0 text-brand-turquoise">
                {formatBdt(product.discountPricePaisa ?? product.pricePaisa)}
              </span>
            </span>
            <span className="sr-only lg:hidden">{product.name}</span>
          </Link>
        </HeroCard>
      ))}
    </ul>
  )
}
