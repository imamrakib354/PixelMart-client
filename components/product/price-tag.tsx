import { discountPercent, formatBdt } from "@/lib/format"
import { cn } from "@/lib/utils"

/** "33% OFF" pill. Renders nothing when there is no discount. */
export function DiscountBadge({
  pricePaisa,
  effectivePricePaisa,
}: {
  pricePaisa: number
  effectivePricePaisa: number
}) {
  const percent = discountPercent(pricePaisa, effectivePricePaisa)
  if (!percent) return null

  return (
    <span className="inline-flex h-6 items-center rounded-md bg-brand-tint px-2 text-xs font-bold whitespace-nowrap text-brand-teal-hover">
      {percent}% OFF
    </span>
  )
}

type PriceTagProps = {
  pricePaisa: number
  effectivePricePaisa: number
  className?: string
}

/** Effective price in BDT, with the struck regular price and discount badge when discounted. */
export function PriceTag({
  pricePaisa,
  effectivePricePaisa,
  className,
}: PriceTagProps) {
  const discounted = effectivePricePaisa < pricePaisa

  return (
    <div
      className={cn("flex flex-wrap items-center gap-x-2 gap-y-1", className)}
    >
      <span className="sr-only">Price</span>
      <span className="font-display text-[22px] leading-none font-bold tracking-tight text-brand-midnight tabular-nums">
        {formatBdt(effectivePricePaisa)}
      </span>
      {discounted && (
        <>
          <span className="sr-only">Was</span>
          <s className="text-sm text-brand-steel tabular-nums">
            {formatBdt(pricePaisa)}
          </s>
          <DiscountBadge
            pricePaisa={pricePaisa}
            effectivePricePaisa={effectivePricePaisa}
          />
        </>
      )}
    </div>
  )
}
