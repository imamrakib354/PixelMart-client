import Image from "next/image"
import Link from "next/link"
import { ArrowUpRightIcon, StarIcon } from "lucide-react"

import { SellerAvatar } from "@/components/product/seller-avatar"
import { formatCount } from "@/lib/format"
import { skipImageOptimizer } from "@/lib/image"
import { cn } from "@/lib/utils"
import type { FeaturedCreator } from "../_lib/home"

// Where each of the three files sits, resting and with the folder open (hover or keyboard focus).
const filePlaces = [
  "left-1/2 top-6 z-30 -translate-x-1/2 motion-safe:group-hover:top-2 motion-safe:group-focus-within:top-2",
  "right-[5%] top-4 z-20 rotate-6 motion-safe:group-hover:right-[1%] motion-safe:group-hover:rotate-12 motion-safe:group-focus-within:rotate-12",
  "left-[5%] top-4 z-10 -rotate-6 motion-safe:group-hover:left-[1%] motion-safe:group-hover:-rotate-12 motion-safe:group-focus-within:-rotate-12",
]

/** A creator as a project folder: their best work fans out of it, their details are on the front. */
export function CreatorCard({ creator }: { creator: FeaturedCreator }) {
  const slug = creator.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")
  const nameId = `creator-${slug}-name`
  const stats = [
    [
      creator.productCount === 1 ? "Product" : "Products",
      formatCount(creator.productCount),
    ],
    [
      creator.totalSales === 1 ? "Sale" : "Sales",
      formatCount(creator.totalSales),
    ],
    ["Rating", creator.rating === null ? "New" : creator.rating.toFixed(1)],
  ]

  return (
    <article aria-labelledby={nameId} className="group flex h-full flex-col">
      <span
        aria-hidden="true"
        className="max-w-[80%] self-start truncate rounded-t-xl bg-accent-hover px-4 pt-2 pb-1 font-mono text-xs font-bold text-accent-foreground transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground"
      >
        /{slug}
      </span>

      <div className="flex flex-1 flex-col rounded-3xl rounded-tl-none bg-accent-hover p-1.5 transition-[background-color,box-shadow] duration-200 group-hover:bg-primary group-hover:shadow-[0_28px_40px_-28px_rgb(0_124_121/0.8)]">
        <ul className="relative h-52">
          {creator.products.map((product, index) => (
            <li
              key={product.id}
              className={cn(
                "absolute w-[62%] transition-all duration-300 ease-out",
                filePlaces[index]
              )}
            >
              <Link
                href={`/products/${product.id}`}
                title={product.name}
                className="block rounded-xl bg-card p-1.5 shadow-[0_12px_22px_-14px_rgb(var(--shadow-ink)/0.6)] outline-none focus-visible:ring-2 focus-visible:ring-foreground"
              >
                <span className="relative block aspect-[4/3] overflow-hidden rounded-lg bg-accent">
                  <Image
                    src={product.thumbnailUrl}
                    alt={product.name}
                    fill
                    sizes="200px"
                    unoptimized={skipImageOptimizer(product.thumbnailUrl)}
                    className="object-cover"
                  />
                </span>
                <span className="block px-0.5 pt-1 font-mono text-[11px] font-bold text-muted-foreground">
                  .{product.fileType}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        {/* The folder's front pocket. */}
        <div className="relative z-40 flex flex-1 flex-col rounded-[1.25rem] bg-card px-4 pb-4">
          <SellerAvatar
            name={creator.name}
            image={creator.image}
            size={60}
            className="-mt-7 self-end text-lg ring-4 ring-card"
          />
          <h3
            id={nameId}
            className="mt-2.5 font-display text-xl font-bold tracking-tight text-foreground"
          >
            {creator.name}
          </h3>
          <p className="truncate text-sm text-muted-foreground">
            {creator.categories.join(" · ")}
          </p>

          <dl className="mt-3.5 grid grid-cols-3 border-y border-dashed border-border py-2.5">
            {stats.map(([term, value]) => (
              <div key={term} className="flex flex-col-reverse">
                <dt className="text-xs text-muted-foreground">{term}</dt>
                <dd className="flex items-center gap-1 font-display text-lg font-extrabold text-foreground tabular-nums">
                  {term === "Rating" && creator.rating !== null && (
                    <StarIcon
                      aria-hidden="true"
                      className="size-4 fill-rating text-rating"
                    />
                  )}
                  {value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Explore searches seller names, so this lists the creator's products. */}
          <Link
            href={`/products?search=${encodeURIComponent(creator.name)}`}
            className="mt-auto inline-flex items-center gap-1.5 self-start rounded-sm pt-3 font-semibold text-primary outline-none hover:text-primary-hover focus-visible:ring-2 focus-visible:ring-ring"
          >
            View their work
            <ArrowUpRightIcon
              aria-hidden="true"
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
            <span className="sr-only">: {creator.name}</span>
          </Link>
        </div>
      </div>
    </article>
  )
}
