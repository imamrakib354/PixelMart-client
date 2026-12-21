import Link from "next/link"

import { exploreHref, priceRanges } from "../_lib/explore"

const inputClass =
  "h-11 w-full rounded-lg border border-brand-border bg-white pr-3 pl-8 text-[15px] text-brand-midnight tabular-nums outline-none [color-scheme:light] placeholder:text-brand-steel focus-visible:border-brand-teal focus-visible:ring-2 focus-visible:ring-brand-teal/30"

/** Min and max price inputs in BDT (fields `minPrice` / `maxPrice`) plus quick-range links. */
export function PriceFields({
  min,
  max,
  params,
}: {
  min: string
  max: string
  params: string
}) {
  return (
    <div>
      <div className="flex items-center gap-2">
        <label className="relative flex-1">
          <span className="sr-only">Minimum price (BDT)</span>
          <span
            aria-hidden="true"
            className="absolute top-1/2 left-3 -translate-y-1/2 text-brand-steel"
          >
            ৳
          </span>
          <input
            name="minPrice"
            type="number"
            min={0}
            max={100000}
            step="any"
            inputMode="decimal"
            defaultValue={min}
            placeholder="Min"
            className={inputClass}
          />
        </label>
        <span aria-hidden="true" className="text-brand-steel">
          –
        </span>
        <label className="relative flex-1">
          <span className="sr-only">Maximum price (BDT)</span>
          <span
            aria-hidden="true"
            className="absolute top-1/2 left-3 -translate-y-1/2 text-brand-steel"
          >
            ৳
          </span>
          <input
            name="maxPrice"
            type="number"
            min={0}
            max={100000}
            step="any"
            inputMode="decimal"
            defaultValue={max}
            placeholder="Max"
            className={inputClass}
          />
        </label>
      </div>
      <ul className="mt-3 flex flex-wrap gap-2">
        {priceRanges.map((range) => {
          const active = range.min === min && range.max === max
          return (
            <li key={range.label}>
              <Link
                href={exploreHref(params, {
                  minPrice: range.min || null,
                  maxPrice: range.max || null,
                })}
                aria-current={active ? "true" : undefined}
                className={
                  active
                    ? "inline-block rounded-full border border-brand-teal bg-brand-tint px-3 py-1.5 text-sm font-semibold text-brand-teal-hover outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
                    : "inline-block rounded-full border border-brand-border bg-brand-porcelain px-3 py-1.5 text-sm font-medium text-brand-midnight transition-colors outline-none hover:border-brand-teal/50 hover:bg-brand-tint focus-visible:ring-2 focus-visible:ring-brand-teal"
                }
              >
                {range.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
