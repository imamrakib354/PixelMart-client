import { CheckIcon } from "lucide-react"

/** "Verified purchase" pill: every review comes from a buyer who bought the product. */
export function VerifiedBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-brand-tint px-2.5 py-0.5 text-xs font-semibold text-brand-teal-hover">
      <CheckIcon aria-hidden="true" className="size-3.5" strokeWidth={3} />
      Verified purchase
    </span>
  )
}
