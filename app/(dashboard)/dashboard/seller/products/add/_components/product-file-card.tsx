"use client"

import { FileArchiveIcon, LockIcon } from "lucide-react"

import { dropzoneClass } from "./add-product-styles"
import { FormCard } from "./form-card"
import {
  fileTypeFromName,
  PRODUCT_FILE_TYPES,
} from "@/lib/data/product-file-types"

// File picker filter: .zip,.pdf,.fig,.psd,.pptx
const accept = PRODUCT_FILE_TYPES.map((type) => `.${type}`).join(",")

function formatSize(bytes: number) {
  return bytes >= 1024 * 1024
    ? `${(bytes / (1024 * 1024)).toFixed(1)} MB`
    : `${Math.max(1, Math.round(bytes / 1024))} KB`
}

/** Private digital file drop zone; file type and size are read from the chosen file (read-only). */
export function ProductFileCard({
  file,
  onFileChange,
}: {
  file: File | null
  onFileChange: (file: File | null) => void
}) {
  const fileType = file ? fileTypeFromName(file.name) : null

  return (
    <FormCard
      title="Digital product file"
      icon={<LockIcon aria-hidden="true" className="size-6" />}
    >
      <label
        className={`${dropzoneClass} min-h-36 cursor-pointer py-6`}
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault()
          onFileChange(event.dataTransfer.files[0] ?? null)
        }}
      >
        <input
          type="file"
          accept={accept}
          className="sr-only"
          onChange={(event) => onFileChange(event.target.files?.[0] ?? null)}
        />
        <FileArchiveIcon
          aria-hidden="true"
          className="size-10 text-brand-teal"
          strokeWidth={1.5}
        />
        <p>
          {file ? (
            <span className="font-semibold">{file.name}</span>
          ) : (
            <>
              Drop your digital product file here or{" "}
              <span className="font-semibold text-brand-teal underline underline-offset-4">
                browse
              </span>
            </>
          )}
        </p>
        <p className="text-xs text-brand-steel">
          ZIP, PDF, FIG, PSD or PPTX, max 50 MB
        </p>
      </label>

      <dl className="grid grid-cols-2 gap-3">
        <div className="rounded-lg bg-brand-porcelain px-4 py-3">
          <dt className="text-sm text-brand-steel">File type</dt>
          <dd className="text-base font-bold text-brand-midnight">
            {!file ? "—" : fileType ? fileType.toUpperCase() : "Not supported"}
          </dd>
        </div>
        <div className="rounded-lg bg-brand-porcelain px-4 py-3">
          <dt className="text-sm text-brand-steel">File size</dt>
          <dd className="text-base font-bold text-brand-midnight">
            {file ? formatSize(file.size) : "—"}
          </dd>
        </div>
      </dl>

      <p className="text-sm text-brand-steel">
        Stored privately. Available to verified buyers after purchase.
      </p>
    </FormCard>
  )
}
