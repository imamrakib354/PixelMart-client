"use client"

import { Share2Icon } from "lucide-react"
import { toast } from "react-toastify"

/** Shares the page with the device share sheet, or copies the link when that is not available. */
export function ShareButton({ title }: { title: string }) {
  async function handleShare() {
    const url = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({ title, url })
        return
      }
      await navigator.clipboard.writeText(url)
      toast.success("Link copied to clipboard.")
    } catch (error) {
      // Closing the share sheet is not an error.
      if ((error as Error).name !== "AbortError") {
        toast.error("Could not share this page.")
      }
    }
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      aria-label="Share this product"
      className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl px-3 text-[15px] font-semibold text-brand-midnight transition-colors outline-none hover:bg-white focus-visible:ring-2 focus-visible:ring-brand-teal"
    >
      <Share2Icon aria-hidden="true" className="size-[18px]" />
      <span aria-hidden="true" className="hidden sm:inline">
        Share
      </span>
    </button>
  )
}
