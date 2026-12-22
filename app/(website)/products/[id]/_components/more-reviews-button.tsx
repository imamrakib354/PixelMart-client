import { ChevronDownIcon } from "lucide-react"

/** Loads the next reviews. */
export function MoreReviewsButton({
  onClick,
  loading,
}: {
  onClick: () => void
  loading: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={loading}
      className="inline-flex h-11 items-center gap-2 rounded-xl border border-brand-border bg-white px-5 text-[15px] font-semibold text-brand-midnight outline-none hover:border-brand-teal/50 hover:bg-brand-tint focus-visible:ring-2 focus-visible:ring-brand-teal disabled:opacity-60"
    >
      {loading ? "Loading..." : "Show more reviews"}
      <ChevronDownIcon aria-hidden="true" className="size-4" />
    </button>
  )
}
