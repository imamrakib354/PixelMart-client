import type { ProductStatus } from "./product-status"

/** Product shape used by the design preview only; real data replaces it later. */
export type SampleProduct = {
  id: string
  name: string
  seller: string
  category: string
  pricePaisa: number
  submitted: string
  /** File name in public/demo/products (without .svg). */
  image: string
  status: ProductStatus
  /** Sample rejection or archive reason, shown on the review card. */
  reason?: string
}

// Sample rows for the design: one product per status so every review card can be previewed.
export const sampleProducts: SampleProduct[] = [
  {
    id: "orbit-finance-kit",
    name: "Orbit Finance Kit",
    seller: "Nabila Rahman",
    category: "UI Kits",
    pricePaisa: 149000,
    submitted: "16 Dec 2026",
    image: "orbit-ui",
    status: "pending",
  },
  {
    id: "forma-portfolio",
    name: "Forma Portfolio",
    seller: "Ryan Ahmed",
    category: "Website Templates",
    pricePaisa: 129000,
    submitted: "17 Dec 2026",
    image: "forma-illustrations",
    status: "approved",
  },
  {
    id: "soft-shapes",
    name: "Soft Shapes",
    seller: "Sadia Karim",
    category: "Illustrations",
    pricePaisa: 89000,
    submitted: "18 Dec 2026",
    image: "pitchdeck-pro",
    status: "rejected",
    reason: "Replace the blurry preview images.",
  },
  {
    id: "nova-starter",
    name: "Nova Starter",
    seller: "Tanvir Lee",
    category: "Website Templates",
    pricePaisa: 199000,
    submitted: "19 Dec 2026",
    image: "nexus-saas",
    status: "archived",
    reason: "Update the kit to match the preview.",
  },
  {
    id: "type-in-practice",
    name: "Type in Practice",
    seller: "Mahi Hasan",
    category: "E-books",
    pricePaisa: 79000,
    submitted: "20 Dec 2026",
    image: "design-handbook",
    status: "pending",
  },
]
