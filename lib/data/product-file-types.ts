import type { ProductFileType } from "@/lib/types/productTypes"

// Product file formats sellers can upload (the API checks the real file contents again).

/** Accepted formats, in display order. */
export const PRODUCT_FILE_TYPES: ProductFileType[] = [
  "zip",
  "pdf",
  "fig",
  "psd",
  "pptx",
]

/** Largest product file, in bytes (50 MB). */
export const MAX_PRODUCT_FILE_BYTES = 50 * 1024 * 1024

/** "Book.PDF" -> "pdf"; null when the extension is not accepted. */
export function fileTypeFromName(fileName: string): ProductFileType | null {
  const extension = fileName.toLowerCase().split(".").pop() ?? ""
  return PRODUCT_FILE_TYPES.find((type) => type === extension) ?? null
}
