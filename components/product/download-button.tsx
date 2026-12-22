"use client"

import { useState } from "react"
import { DownloadIcon, LoaderIcon } from "lucide-react"
import { toast } from "react-toastify"

import { cn } from "@/lib/utils"

/**
 * Downloads a purchased file. Express checks the purchase again on every download. Without a
 * `label` it is only an icon.
 */
export function DownloadButton({
  productId,
  name,
  fileType,
  label,
  className,
  onDownloaded,
}: {
  productId: string
  name: string
  fileType: string
  /** Text beside the icon, e.g. "Download file". */
  label?: string
  className: string
  /** Called after a successful download. */
  onDownloaded?: () => void
}) {
  const [loading, setLoading] = useState(false)

  async function handleDownload() {
    setLoading(true)
    try {
      const response = await fetch(`/api/downloads/${productId}`)
      if (!response.ok) {
        const data = await response.json().catch(() => null)
        toast.error(data?.message ?? "Could not download the file.")
        return
      }
      // Hand the finished file to the browser's own download.
      const url = URL.createObjectURL(await response.blob())
      const link = document.createElement("a")
      link.href = url
      link.download = `${name}.${fileType}`
      link.click()
      URL.revokeObjectURL(url)
      toast.success(`${name} was downloaded.`)
      onDownloaded?.()
    } catch {
      toast.error("Could not download the file. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <button
      type="button"
      disabled={loading}
      onClick={handleDownload}
      aria-label={loading ? `Downloading ${name}` : `Download ${name}`}
      title="Download"
      className={cn("disabled:cursor-wait", className)}
    >
      {loading ? (
        <LoaderIcon aria-hidden="true" className="size-5 animate-spin" />
      ) : (
        <DownloadIcon aria-hidden="true" className="size-5" />
      )}
      {label && (loading ? "Downloading…" : label)}
    </button>
  )
}
