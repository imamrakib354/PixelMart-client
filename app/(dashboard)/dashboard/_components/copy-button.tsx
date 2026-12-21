"use client"

import { CopyIcon } from "lucide-react"
import { toast } from "react-toastify"

/** Small icon button that copies a value (for example a transaction ID) to the clipboard. */
export function CopyButton({ value, label }: { value: string; label: string }) {
  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value)
      toast.success(`${label} copied.`)
    } catch {
      toast.error("Could not copy. Select the text and copy it instead.")
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${label.toLowerCase()}`}
      className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-brand-steel transition-colors outline-none hover:bg-brand-tint hover:text-brand-teal-hover focus-visible:ring-2 focus-visible:ring-brand-teal"
    >
      <CopyIcon aria-hidden="true" className="size-4" />
    </button>
  )
}
