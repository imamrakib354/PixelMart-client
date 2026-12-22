"use client"

import { DownloadIcon } from "lucide-react"
import { toast } from "react-toastify"

/** Downloads are not connected yet (same message as on Product Details). */
export function DownloadButton({ className }: { className: string }) {
  return (
    <button
      type="button"
      onClick={() => toast.info("Downloads will be available soon.")}
      className={className}
    >
      <DownloadIcon aria-hidden="true" className="size-5" />
      Download file
    </button>
  )
}
