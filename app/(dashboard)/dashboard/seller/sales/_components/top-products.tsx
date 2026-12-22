import { cardClass } from "../../../_components/dashboard-styles"
import { ProductThumb } from "../../../_components/product-thumb"
import { formatBdt } from "@/lib/format"
import type { SellerSalesResult } from "@/lib/types/orderTypes"
import { cn } from "@/lib/utils"

function ShareBar({ percent, muted }: { percent: number; muted?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="mt-2 block h-2 overflow-hidden rounded-full bg-brand-border/60"
    >
      <span
        className={cn(
          "block h-full rounded-full",
          muted ? "bg-brand-steel/40" : "bg-brand-teal"
        )}
        style={{ width: `${percent}%` }}
      />
    </span>
  )
}

/** The month's three best sellers with each product's share of gross sales. */
export function TopProducts({
  products,
  grossPaisa,
}: {
  /** Every product sold in the month, biggest first. */
  products: SellerSalesResult["products"]
  grossPaisa: number
}) {
  const share = (value: number) =>
    grossPaisa ? Math.round((value / grossPaisa) * 100) : 0
  const others = products.slice(3)
  const otherGross = others.reduce((sum, item) => sum + item.grossPaisa, 0)
  const otherItems = others.reduce((sum, item) => sum + item.items, 0)

  return (
    <section
      aria-labelledby="top-products-heading"
      className={cn(cardClass, "p-5 sm:p-6")}
    >
      <h2
        id="top-products-heading"
        className="font-display text-xl font-extrabold text-brand-midnight"
      >
        Top products
      </h2>
      <p className="text-[15px] text-brand-steel">Share of gross sales</p>

      {products.length === 0 && (
        <p className="mt-4 text-brand-steel">Nothing sold this month.</p>
      )}
      <ol className="mt-4 space-y-4">
        {products.slice(0, 3).map((item, index) => (
          <li key={item.productId} className="flex items-center gap-3">
            <span className="w-4 text-sm font-bold text-brand-steel">
              {index + 1}
            </span>
            <ProductThumb src={item.thumbnailUrl} className="size-12" />
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-3">
                <p className="truncate font-bold text-brand-midnight">
                  {item.name}
                </p>
                <p className="shrink-0 text-[15px] font-semibold text-brand-midnight tabular-nums">
                  {formatBdt(item.grossPaisa)}
                </p>
              </div>
              <p className="text-sm text-brand-steel">
                {item.items} sold · {share(item.grossPaisa)}%
              </p>
              <ShareBar percent={share(item.grossPaisa)} />
            </div>
          </li>
        ))}
        {others.length > 0 && (
          <li className="flex items-center gap-3">
            <span className="w-4" />
            <span
              aria-hidden="true"
              className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-brand-porcelain text-sm font-bold text-brand-steel"
            >
              +{others.length}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-3">
                <p className="font-bold text-brand-midnight">Other products</p>
                <p className="shrink-0 text-[15px] font-semibold text-brand-midnight tabular-nums">
                  {formatBdt(otherGross)}
                </p>
              </div>
              <p className="text-sm text-brand-steel">
                {otherItems} sold · {share(otherGross)}%
              </p>
              <ShareBar percent={share(otherGross)} muted />
            </div>
          </li>
        )}
      </ol>
    </section>
  )
}
