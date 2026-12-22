"use client"

import Image from "next/image"
import Link from "next/link"
import { m } from "motion/react"

import { skipImageOptimizer } from "@/lib/image"
import { duration, ease, hoverTransition } from "@/lib/motion"
import type { RecentPurchase } from "@/lib/types/dashboardTypes"

/** Where each cover lies, from the back to the front. */
const places = [
  { rotate: -9, x: 0 },
  { rotate: 0, x: 72 },
  { rotate: 9, x: 144 },
]

/** The latest purchases spread out like cards. A cover rises on hover and opens its product. */
export function CoverFan({ covers }: { covers: RecentPurchase["items"] }) {
  return (
    <ul className="relative hidden h-44 w-[340px] shrink-0 md:block">
      {covers.map((cover, index) => (
        <m.li
          key={cover.productId}
          className="absolute top-5 left-0 hover:z-10"
          initial={{ opacity: 0, rotate: 0, x: 72 }}
          animate={{ opacity: 1, ...places[index] }}
          transition={{ duration: duration.hero, ease, delay: index * 0.08 }}
          whileHover={{ y: -12, transition: hoverTransition }}
        >
          <Link
            href={`/products/${cover.productId}`}
            aria-label={cover.name}
            title={cover.name}
            className="relative block h-34 w-44 overflow-hidden rounded-2xl border-4 border-white bg-brand-tint shadow-[0_18px_32px_-16px_rgb(16_37_53/0.6)] outline-none focus-visible:ring-3 focus-visible:ring-brand-teal"
          >
            {cover.thumbnailUrl && (
              <Image
                src={cover.thumbnailUrl}
                alt=""
                fill
                sizes="176px"
                unoptimized={skipImageOptimizer(cover.thumbnailUrl)}
                className="object-cover"
              />
            )}
          </Link>
        </m.li>
      ))}
    </ul>
  )
}
