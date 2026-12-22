import Link from "next/link"
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  DownloadIcon,
  LockIcon,
  ReceiptTextIcon,
  ShoppingBagIcon,
  StarIcon,
} from "lucide-react"

import { ProductThumbnail } from "@/components/product/product-thumbnail"
import { discountPercent, formatBdt } from "@/lib/format"
import type { Quote } from "@/lib/types/paymentTypes"

const benefits = [
  { icon: DownloadIcon, text: "Download as soon as the payment is verified" },
  { icon: ReceiptTextIcon, text: "Receipt and file stay in My Purchases" },
  { icon: StarIcon, text: "Review the product after you buy it" },
]

/** The products being bought, the price breakdown and the Pay button. */
export function OrderSummary({
  quote,
  gatewayName,
  isPaying,
}: {
  quote: Quote
  gatewayName: string
  isPaying: boolean
}) {
  const { subtotalPaisa, discountPaisa, totalPaisa } = quote
  const count = quote.items.length

  return (
    <section
      aria-labelledby="summary-heading"
      className="overflow-hidden rounded-2xl border border-brand-border bg-white shadow-[0_14px_34px_-22px_rgb(16_37_53/0.35)]"
    >
      <div className="p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <h2
            id="summary-heading"
            className="flex items-center gap-2.5 font-display text-2xl font-extrabold text-brand-midnight"
          >
            <ShoppingBagIcon
              aria-hidden="true"
              className="size-5 text-brand-teal"
            />
            Order summary
          </h2>
          <span className="rounded-lg bg-brand-porcelain px-2.5 py-1 text-sm font-semibold text-brand-steel">
            {count} {count === 1 ? "item" : "items"}
          </span>
        </div>

        <ul className="mt-5 space-y-4">
          {quote.items.map((item) => (
            <li key={item.productId} className="flex items-center gap-4">
              <ProductThumbnail
                image={{ url: item.thumbnailUrl }}
                alt=""
                sizes="96px"
                className="relative h-20 w-24 shrink-0 rounded-xl"
              />
              <div className="min-w-0 flex-1">
                <Link
                  href={`/products/${item.productId}`}
                  className="font-bold text-brand-midnight underline-offset-4 outline-none hover:underline focus-visible:underline"
                >
                  {item.name}
                  <ArrowUpRightIcon
                    aria-hidden="true"
                    className="ml-1 inline size-4 text-brand-steel"
                  />
                </Link>
                <p className="text-sm text-brand-steel">
                  {item.fileType.toUpperCase()} · Digital download
                </p>
                {quote.items.length > 1 && (
                  <p className="font-bold text-brand-midnight tabular-nums">
                    {formatBdt(item.sellingPricePaisa)}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>

        <dl className="mt-5 space-y-2.5 border-t border-brand-border pt-4 text-[15px]">
          <div className="flex justify-between gap-4">
            <dt className="text-brand-steel">Subtotal</dt>
            <dd className="font-bold tabular-nums">
              {formatBdt(subtotalPaisa)}
            </dd>
          </div>
          {discountPaisa > 0 && (
            <div className="flex justify-between gap-4">
              <dt className="flex items-center gap-2 text-brand-steel">
                Discount
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-bold text-emerald-700">
                  {discountPercent(subtotalPaisa, totalPaisa)}% off
                </span>
              </dt>
              <dd className="font-bold text-emerald-700 tabular-nums">
                −{formatBdt(discountPaisa)}
              </dd>
            </div>
          )}
          <div className="flex items-baseline justify-between gap-4 border-t border-dashed border-brand-border pt-3.5">
            <dt className="font-display text-xl font-extrabold">
              Total <span className="text-xs text-brand-steel">BDT</span>
            </dt>
            <dd className="font-display text-3xl font-extrabold tracking-tight tabular-nums">
              {formatBdt(totalPaisa)}
            </dd>
          </div>
        </dl>

        <button
          type="submit"
          disabled={isPaying}
          className="mt-5 inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-xl bg-brand-teal px-4 py-2 text-[17px] font-bold text-white shadow-[0_12px_24px_-12px_rgb(0_124_121/0.8)] transition-colors outline-none hover:bg-brand-teal-hover focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 active:bg-brand-teal-active disabled:cursor-wait disabled:opacity-70"
        >
          <LockIcon aria-hidden="true" className="size-5 shrink-0" />
          {isPaying
            ? `Opening ${gatewayName}…`
            : `Pay ${formatBdt(totalPaisa)} with ${gatewayName}`}
          <ArrowRightIcon aria-hidden="true" className="size-5 shrink-0" />
        </button>
        <p className="mt-3 text-center text-sm text-brand-steel">
          One-time payment · No subscription
        </p>
      </div>

      <ul className="space-y-2.5 border-t border-brand-border bg-brand-porcelain/70 px-5 py-4 sm:px-6">
        {benefits.map(({ icon: Icon, text }) => (
          <li
            key={text}
            className="flex items-center gap-3 text-[15px] text-brand-midnight"
          >
            <Icon
              aria-hidden="true"
              className="size-4.5 shrink-0 text-brand-teal"
            />
            {text}
          </li>
        ))}
      </ul>
    </section>
  )
}
