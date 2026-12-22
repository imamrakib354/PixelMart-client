"use client"

import { CopyIcon } from "lucide-react"
import { toast } from "react-toastify"

/** Copies a reference number so the buyer can send it to support. */
export function CopyButton({ value, label }: { value: string; label: string }) {
  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      toast.success(`${label} copied.`)
    } catch {
      toast.error("Could not copy. Select the text instead.")
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy ${label}`}
      className="rounded-md p-1.5 text-brand-steel outline-none hover:bg-brand-tint hover:text-brand-teal focus-visible:ring-2 focus-visible:ring-brand-teal"
    >
      <CopyIcon aria-hidden="true" className="size-4" />
    </button>
  )
}
