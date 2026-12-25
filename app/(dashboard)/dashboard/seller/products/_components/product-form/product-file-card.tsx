"use client"

import { FileArchiveIcon, LockIcon } from "lucide-react"

import { dropzoneClass } from "./form-styles"
import { FormCard } from "./form-card"
import {
  fileTypeFromName,
  PRODUCT_FILE_TYPES,
} from "@/lib/data/product-file-types"
import { formatFileSize } from "@/lib/format"
import type { SellerProduct } from "@/lib/types/productTypes"

// File picker filter: .zip,.pdf,.fig,.psd,.pptx
const accept = PRODUCT_FILE_TYPES.map((type) => `.${type}`).join(",")

/** Private digital file drop zone; file type and size are read from the chosen file (read-only). */
export function ProductFileCard({
  file,
  onFileChange,
  product,
}: {
  file: File | null
  /** The product being edited: it keeps its file unless a new one is chosen. */
  product?: SellerProduct
  onFileChange: (file: File | null) => void
}) {
  const fileType = file ? fileTypeFromName(file.name) : product?.fileType
  const fileSize = file?.size ?? product?.fileSize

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
          className="size-10 text-primary"
          strokeWidth={1.5}
        />
        <p>
          {file ? (
            <span className="font-semibold">{file.name}</span>
          ) : (
            <>
              {product
                ? "To replace the file, drop a new one here or"
                : "Drop your digital product file here or"}{" "}
              <span className="font-semibold text-primary underline underline-offset-4">
                browse
              </span>
            </>
          )}
        </p>
        <p className="text-xs text-muted-foreground">
          ZIP, PDF, FIG, PSD or PPTX, max 50 MB
        </p>
      </label>

      {product && !file && (
        <p className="text-[15px] break-words text-foreground">
          Current file: <strong>{product.fileName}</strong>
        </p>
      )}

      <dl className="grid grid-cols-2 gap-3">
        <div className="rounded-lg bg-surface px-4 py-3">
          <dt className="text-sm text-muted-foreground">File type</dt>
          <dd className="text-base font-bold text-foreground">
            {fileType?.toUpperCase() ?? (file ? "Not supported" : "—")}
          </dd>
        </div>
        <div className="rounded-lg bg-surface px-4 py-3">
          <dt className="text-sm text-muted-foreground">File size</dt>
          <dd className="text-base font-bold text-foreground">
            {fileSize ? formatFileSize(fileSize) : "—"}
          </dd>
        </div>
      </dl>

      <p className="text-sm text-muted-foreground">
        Stored privately. Available to verified buyers after purchase.
      </p>
    </FormCard>
  )
}
