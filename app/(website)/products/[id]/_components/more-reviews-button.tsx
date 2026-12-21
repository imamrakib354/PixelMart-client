"use client"

import { ChevronDownIcon } from "lucide-react"
import { toast } from "react-toastify"

/** Loads the next reviews (design: paging is connected later). */
export function MoreReviewsButton({ remaining }: { remaining: number }) {
  return (
    <button
      type="button"
      onClick={() => toast.info("More reviews will load here soon.")}
      className="inline-flex h-11 items-center gap-2 rounded-xl border border-brand-border bg-white px-5 text-[15px] font-semibold text-brand-midnight outline-none hover:border-brand-teal/50 hover:bg-brand-tint focus-visible:ring-2 focus-visible:ring-brand-teal"
    >
      Show more reviews ({remaining})
      <ChevronDownIcon aria-hidden="true" className="size-4" />
    </button>
  )
}
