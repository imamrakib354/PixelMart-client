import type { ProductFileType } from "@/lib/types/productTypes"

// Demo data for the seller pages (My Products, Sales, Earnings, Reviews). DESIGN ONLY: it will be
// replaced by the seller's real products, paid orders and reviews. Money is integer paisa.

const bdt = (taka: number) => taka * 100

/** Platform commission rate: 10% of every verified paid sale; the seller keeps 90%. */
export const COMMISSION_RATE = 0.1

/** Commission and net earnings for one sale, in paisa. */
export function splitSale(grossPaisa: number) {
  const commission = Math.round(grossPaisa * COMMISSION_RATE)
  return { commission, net: grossPaisa - commission }
}

// ---- Products ----

export type SellerProductStatus =
  "approved" | "pending" | "rejected" | "archived"

export type SellerProduct = {
  /** Home demo product id, so View details opens a page that exists. */
  id: string
  name: string
  image: string
  category: string
  fileType: ProductFileType
  pricePaisa: number
  discountPricePaisa: number | null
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
    id: "p-002",
    name: "Orbit Finance Kit",
    image: "/demo/products/orbit-ui.svg",
    category: "UI Kits",
    fileType: "fig",
    pricePaisa: bdt(1990),
    discountPricePaisa: bdt(1490),
    sales: 48,
    rating: 4.9,
    reviews: 31,
    status: "approved",
    createdAt: "2026-12-16T10:00:00+06:00",
  },
  {
    id: "p-001",
    name: "Forma Portfolio",
    image: "/demo/products/nexus-saas.svg",
    category: "Website Templates",
    fileType: "zip",
    pricePaisa: bdt(1290),
    discountPricePaisa: null,
    sales: 0,
    rating: null,
    reviews: 0,
    status: "rejected",
    createdAt: "2026-12-15T10:00:00+06:00",
    rejectionReason:
      "The preview images show screenshots from another website. Please upload previews of your own template, then resubmit it for review.",
  },
  {
    id: "p-004",
    name: "Soft Shapes",
    image: "/demo/products/forma-illustrations.svg",
    category: "Graphics",
    fileType: "psd",
    pricePaisa: bdt(890),
    discountPricePaisa: null,
    sales: 0,
    rating: null,
    reviews: 0,
    status: "pending",
    createdAt: "2026-12-14T10:00:00+06:00",
  },
  {
    id: "p-003",
    name: "Nova Starter",
    image: "/demo/products/taskflow.svg",
    category: "Source Code",
    fileType: "zip",
    pricePaisa: bdt(1990),
    discountPricePaisa: null,
    sales: 24,
    rating: 4.8,
    reviews: 17,
    status: "approved",
    createdAt: "2026-12-13T10:00:00+06:00",
  },
  {
    id: "p-005",
    name: "Type in Practice",
    image: "/demo/products/design-handbook.svg",
    category: "E-books",
    fileType: "pdf",
    pricePaisa: bdt(790),
    discountPricePaisa: null,
    sales: 12,
    rating: 4.7,
    reviews: 8,
    status: "archived",
    createdAt: "2026-12-12T10:00:00+06:00",
  },
  {
    id: "p-006",
    name: "Pitch Deck Pro",
    image: "/demo/products/pitchdeck-pro.svg",
    category: "Presentation Templates",
    fileType: "pptx",
    pricePaisa: bdt(1590),
    discountPricePaisa: bdt(1290),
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

/** What a buyer pays for a product: the discount price when there is one. */
export function effectivePrice(product: SellerProduct) {
  return product.discountPricePaisa ?? product.pricePaisa
}

// ---- Sales ----

export type SellerSale = {
  orderId: string
  productId: string
  /** ISO date and time. */
  purchasedAt: string
  quantity: number
  grossPaisa: number
}

const sale = (
  orderId: string,
  productId: string,
  day: number,
  time: string
): SellerSale => ({
  orderId,
  productId,
  purchasedAt: `2026-12-${day}T${time}+06:00`,
  quantity: 1,
  grossPaisa: effectivePrice(findProduct(productId)),
})

/** The latest verified paid order items (page 1). */
export const sellerSales: SellerSale[] = [
  sale("#PM-1084", "p-002", 21, "14:20:00"),
  sale("#PM-1083", "p-003", 21, "11:05:00"),
  sale("#PM-1082", "p-006", 20, "19:48:00"),
  sale("#PM-1081", "p-002", 20, "10:12:00"),
  sale("#PM-1080", "p-005", 19, "16:30:00"),
  sale("#PM-1079", "p-003", 19, "09:41:00"),
  sale("#PM-1078", "p-006", 18, "21:15:00"),
]

/** December 2026 totals for the whole month (the table shows the latest items). */
export const salesSummary = {
  itemsSold: 36,
  grossPaisa: bdt(48000),
  ...splitSale(bdt(48000)),
}

/** Gross sales per day of December 2026, in taka (sums to ৳48,000). */
export const dailyGross = [
  1490, 2280, 1790, 3280, 1990, 2480, 890, 1290, 3480, 2490, 1990, 2280, 1490,
  3180, 2780, 1790, 2490, 3200, 2280, 2780, 2280,
]

/** Best sellers this month; "Other products" is the rest. */
export const topProducts = [
  { productId: "p-002", items: 11, grossPaisa: bdt(16390) },
  { productId: "p-003", items: 8, grossPaisa: bdt(15920) },
  { productId: "p-006", items: 6, grossPaisa: bdt(7740) },
]
export const otherProducts = { items: 11, grossPaisa: bdt(7950) }

// ---- Earnings ----

export type EarningsStatement = {
  key: string
  month: string
  /** Verified paid order items in the month. */
  orders: number
  grossPaisa: number
}

/** Monthly statements for 2026, newest first. Net = 90% of gross. */
export const earningsStatements: EarningsStatement[] = [
  { key: "2026-12", month: "December", orders: 36, grossPaisa: bdt(48000) },
  { key: "2026-11", month: "November", orders: 33, grossPaisa: bdt(43400) },
  { key: "2026-10", month: "October", orders: 30, grossPaisa: bdt(39500) },
  { key: "2026-09", month: "September", orders: 28, grossPaisa: bdt(37200) },
  { key: "2026-08", month: "August", orders: 25, grossPaisa: bdt(32100) },
  { key: "2026-07", month: "July", orders: 20, grossPaisa: bdt(27000) },
]

/** One earnings history row of a statement. */
export type EarningRow = {
  productId: string
  /** ISO date and time. */
  paidAt: string
  grossPaisa: number
}

/** The first page of history rows for a statement (same products and days in every month). */
export function statementRows(monthKey: string): EarningRow[] {
  return sellerSales.slice(0, 5).map((item) => ({
    productId: item.productId,
    paidAt: item.purchasedAt.replace("2026-12", monthKey),
    grossPaisa: item.grossPaisa,
  }))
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
