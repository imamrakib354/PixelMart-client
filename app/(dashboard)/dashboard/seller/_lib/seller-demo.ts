import { findDemoProduct, type DemoProduct } from "../../_lib/demo-catalog"

// Demo data for the seller pages that are still designs (My Products and Reviews). It will be
// replaced by the seller's real products and reviews. Money is integer paisa.

// ---- Products ----

export type SellerProductStatus =
  "approved" | "pending" | "rejected" | "archived"

export type SellerProduct = DemoProduct & {
  sales: number
  /** Average rating, or null while there are no reviews. */
  rating: number | null
  reviews: number
  status: SellerProductStatus
  /** ISO date. */
  createdAt: string
  /** The admin's reason, kept only for rejected products. */
  rejectionReason?: string
}

export const sellerProducts: SellerProduct[] = [
  {
    ...findDemoProduct("p-002"),
    sales: 48,
    rating: 4.9,
    reviews: 31,
    status: "approved",
    createdAt: "2026-12-16T10:00:00+06:00",
  },
  {
    ...findDemoProduct("p-001"),
    sales: 0,
    rating: null,
    reviews: 0,
    status: "rejected",
    createdAt: "2026-12-15T10:00:00+06:00",
    rejectionReason:
      "The preview images show screenshots from another website. Please upload previews of your own template, then resubmit it for review.",
  },
  {
    ...findDemoProduct("p-004"),
    sales: 0,
    rating: null,
    reviews: 0,
    status: "pending",
    createdAt: "2026-12-14T10:00:00+06:00",
  },
  {
    ...findDemoProduct("p-003"),
    sales: 24,
    rating: 4.8,
    reviews: 17,
    status: "approved",
    createdAt: "2026-12-13T10:00:00+06:00",
  },
  {
    ...findDemoProduct("p-005"),
    sales: 12,
    rating: 4.7,
    reviews: 8,
    status: "archived",
    createdAt: "2026-12-12T10:00:00+06:00",
  },
  {
    ...findDemoProduct("p-006"),
    sales: 17,
    rating: 4.6,
    reviews: 11,
    status: "approved",
    createdAt: "2026-12-10T10:00:00+06:00",
  },
]

/** Tab counts for all of the seller's products (not only the rows on this page). */
export const productCounts = {
  all: 24,
  approved: 16,
  pending: 4,
  rejected: 2,
  archived: 2,
}

export function findProduct(id: string) {
  const product = sellerProducts.find((item) => item.id === id)
  if (!product) throw new Error(`Unknown demo product ${id}`)
  return product
}

// ---- Reviews ----

export type SellerReview = {
  id: string
  reviewer: string
  productId: string
  rating: number
  comment: string
  /** ISO date. */
  createdAt: string
}

export const sellerReviews: SellerReview[] = [
  {
    id: "r-1",
    reviewer: "Aisha Khan",
    productId: "p-002",
    rating: 5,
    comment:
      "I changed the colors once and all 48 screens updated. The components saved me hours, and the file is organised better than most paid kits.",
    createdAt: "2026-12-21T10:00:00+06:00",
  },
  {
    id: "r-2",
    reviewer: "Tanvir Hasan",
    productId: "p-003",
    rating: 4,
    comment:
      "Clean project structure and a clear README. I would like a few more example pages, but it got my MVP moving in a weekend.",
    createdAt: "2026-12-20T10:00:00+06:00",
  },
  {
    id: "r-3",
    reviewer: "Sadia Karim",
    productId: "p-006",
    rating: 5,
    comment:
      "Used it for our seed-round pitch. The slides look expensive and every chart is fully editable.",
    createdAt: "2026-12-19T10:00:00+06:00",
  },
  {
    id: "r-4",
    reviewer: "Rafiul Islam",
    productId: "p-002",
    rating: 5,
    comment:
      "Auto layout is set up properly, which is rare. The dark theme worked out of the box.",
    createdAt: "2026-12-18T10:00:00+06:00",
  },
  {
    id: "r-5",
    reviewer: "Mushfiq Ahmed",
    productId: "p-005",
    rating: 4,
    comment:
      "Practical and easy to read. I would have liked more exercises at the end of each chapter.",
    createdAt: "2026-12-17T10:00:00+06:00",
  },
  {
    id: "r-6",
    reviewer: "Nusrat Jahan",
    productId: "p-003",
    rating: 5,
    comment:
      "Everything installed first try and the folder layout is easy to extend. Great value for the price.",
    createdAt: "2026-12-15T10:00:00+06:00",
  },
  {
    id: "r-7",
    reviewer: "Arif Rahman",
    productId: "p-006",
    rating: 3,
    comment:
      "Good layouts, but I expected more icon variations. Support replied quickly, though.",
    createdAt: "2026-12-12T10:00:00+06:00",
  },
]

/** Number of reviews for 5, 4, 3, 2 and 1 stars across all of the seller's products. */
export const ratingBreakdown: [number, number, number, number, number] = [
  26, 4, 1, 0, 0,
]
