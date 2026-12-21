// Display formatters for marketplace values.

const numberFormat = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2,
})

/** Formats integer paisa as BDT, e.g. 320000 -> "৳3,200" and 249050 -> "৳2,490.5". */
export function formatBdt(paisa: number) {
  return `৳${numberFormat.format(paisa / 100)}`
}

/** Formats a count with thousands separators, e.g. 1240 -> "1,240". */
export function formatCount(value: number) {
  return numberFormat.format(value)
}

/** Whole-number discount percentage (rounded down), or 0 when there is no discount. */
export function discountPercent(
  pricePaisa: number,
  effectivePricePaisa: number
) {
  if (effectivePricePaisa >= pricePaisa || pricePaisa <= 0) return 0
  return Math.floor(((pricePaisa - effectivePricePaisa) / pricePaisa) * 100)
}

/** Formats an ISO date as "15 Dec 2026" in Bangladesh time (same on server and browser). */
export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  })
}
