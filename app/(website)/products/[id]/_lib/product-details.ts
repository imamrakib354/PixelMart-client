import type { ProductFileType } from "@/lib/types/productTypes"

/** What the viewer can do on the Product Details page. */
export type ViewerState =
  /** Not signed in: buying sends them to login and back. */
  | "guest"
  /** Signed-in buyer who has not bought this product. */
  | "buyer"
  /** Bought it, no review yet. */
  | "purchased"
  /** Bought it and already reviewed it (can edit or delete). */
  | "reviewed"
  /** Bought it, but an admin removed their review: it cannot be changed or written again. */
  | "removed"
  /** The seller who owns this product: cannot buy or review it. */
  | "own"
  /** Another seller or an admin: only buyer accounts can purchase. */
  | "staff"

/** Program that opens each file type (shown in File details). */
export const opensWith: Record<ProductFileType, string> = {
  zip: "Any ZIP tool",
  pdf: "Any PDF reader",
  fig: "Figma",
  psd: "Adobe Photoshop",
  pptx: "PowerPoint, Keynote",
}
