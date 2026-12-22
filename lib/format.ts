// Display formatters for marketplace values.

const numberFormat = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2,
})

// Two decimals, or none for a whole amount.
const moneyFormat = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
  trailingZeroDisplay: "stripIfInteger",
})

/** Formats integer paisa as BDT, e.g. 320000 -> "৳3,200" and 249050 -> "৳2,490.50". */
export function formatBdt(paisa: number) {
  return `৳${moneyFormat.format(paisa / 100)}`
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

/** Formats a file size in bytes, e.g. 12_400_000 -> "11.8 MB" and 2048 -> "2 KB". */
export function formatFileSize(bytes: number) {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  return `${Math.max(1, Math.round(bytes / 1024))} KB`
}

/** Formats an ISO date as a 24-hour time such as "14:20" in Bangladesh time. */
export function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Dhaka",
  })
}

/** How long ago something happened, e.g. "just now", "3 hours ago", "yesterday". */
export function timeAgo(iso: string) {
  const relative = new Intl.RelativeTimeFormat("en", { numeric: "auto" })
  const minutes = Math.floor((Date.now() - Date.parse(iso)) / 60_000)
  if (minutes < 1) return "just now"
  if (minutes < 60) return relative.format(-minutes, "minute")
  if (minutes < 24 * 60)
    return relative.format(-Math.floor(minutes / 60), "hour")
  const days = Math.floor(minutes / (24 * 60))
  return days < 30 ? relative.format(-days, "day") : formatDate(iso)
}
