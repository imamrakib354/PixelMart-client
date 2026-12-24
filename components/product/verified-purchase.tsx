import { ShieldCheckIcon } from "lucide-react"

/** Small green chip that shows the review comes from a paying buyer. */
export function VerifiedPurchase() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-success-surface px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap text-success">
      <ShieldCheckIcon aria-hidden="true" className="size-3.5" />
      Verified purchase
    </span>
  )
}
