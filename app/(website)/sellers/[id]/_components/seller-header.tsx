import {
  ArrowUpRightIcon,
  BadgeCheckIcon,
  CalendarDaysIcon,
} from "lucide-react"

import { SellerAvatar } from "@/components/product/seller-avatar"
import { formatCount, formatDate } from "@/lib/format"
import type { PublicSeller } from "@/lib/types/sellerTypes"

/** Who the seller is, what they say about their store, and their totals. */
export function SellerHeader({ seller }: { seller: PublicSeller }) {
  const stats = [
    ["Products", formatCount(seller.products)],
    ["Sales", formatCount(seller.sales)],
    ["Rating", seller.rating === null ? "New" : seller.rating.toFixed(1)],
    ["Reviews", formatCount(seller.reviews)],
  ]

  return (
    <section
      aria-labelledby="seller-name"
      className="overflow-hidden rounded-3xl border border-border bg-card"
    >
      <div
        aria-hidden="true"
        className="h-28 bg-accent-hover bg-[linear-gradient(rgb(0_124_121/0.1)_1px,transparent_1px),linear-gradient(90deg,rgb(0_124_121/0.1)_1px,transparent_1px)] bg-[length:28px_28px] sm:h-36"
      />

      <div className="grid gap-6 px-5 pb-6 sm:px-8 sm:pb-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-10">
        <div className="min-w-0">
          <SellerAvatar
            name={seller.name}
            image={seller.image}
            size={112}
            className="-mt-14 text-3xl ring-4 ring-card"
          />
          <h1
            id="seller-name"
            className="mt-4 flex items-center gap-2 font-display text-3xl leading-tight font-extrabold tracking-tight break-words text-foreground sm:text-4xl"
          >
            {seller.storeName}
            <BadgeCheckIcon
              aria-label="Approved seller"
              className="size-7 shrink-0 text-primary"
            />
          </h1>
          <p className="mt-1 font-semibold text-primary">by {seller.name}</p>
          {seller.about && (
            <p className="mt-4 max-w-[65ch] leading-relaxed break-words text-foreground/85">
              {seller.about}
            </p>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px]">
            {seller.sellerSince && (
              <span className="inline-flex items-center gap-2 text-muted-foreground">
                <CalendarDaysIcon aria-hidden="true" className="size-[18px]" />
                Seller since {formatDate(seller.sellerSince)}
              </span>
            )}
            {seller.portfolioUrl && (
              <a
                href={seller.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-sm font-semibold text-primary outline-none hover:text-primary-hover focus-visible:ring-2 focus-visible:ring-ring"
              >
                Portfolio
                <ArrowUpRightIcon aria-hidden="true" className="size-4" />
              </a>
            )}
          </div>
        </div>

        <dl className="grid grid-cols-2 content-start gap-3 lg:pt-6">
          {stats.map(([label, value]) => (
            <div
              key={label}
              className="flex flex-col-reverse rounded-2xl bg-surface px-4 py-3"
            >
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd className="font-display text-2xl font-extrabold text-foreground tabular-nums">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
