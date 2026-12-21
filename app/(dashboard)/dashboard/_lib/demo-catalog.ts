import type { ProductFileType } from "@/lib/types/productTypes"

// Demo products shared by the buyer, seller and admin dashboard designs. DESIGN ONLY: the ids are the
// home demo product ids, so "View product" links open a page that exists. Money is integer paisa.

const bdt = (taka: number) => taka * 100

/** The basic facts about a product that every dashboard shows. */
export type DemoProduct = {
  id: string
  name: string
  image: string
  category: string
  fileType: ProductFileType
  pricePaisa: number
  discountPricePaisa: number | null
}

export const demoProducts: DemoProduct[] = [
  {
    id: "p-002",
    name: "Orbit Finance Kit",
    image: "/demo/products/orbit-ui.svg",
    category: "UI Kits",
    fileType: "fig",
    pricePaisa: bdt(1990),
    discountPricePaisa: bdt(1490),
  },
  {
    id: "p-001",
    name: "Forma Portfolio",
    image: "/demo/products/nexus-saas.svg",
    category: "Website Templates",
    fileType: "zip",
    pricePaisa: bdt(1290),
    discountPricePaisa: null,
  },
  {
    id: "p-004",
    name: "Soft Shapes",
    image: "/demo/products/forma-illustrations.svg",
    category: "Graphics",
    fileType: "psd",
    pricePaisa: bdt(890),
    discountPricePaisa: null,
  },
  {
    id: "p-003",
    name: "Nova Starter",
    image: "/demo/products/taskflow.svg",
    category: "Source Code",
    fileType: "zip",
    pricePaisa: bdt(1990),
    discountPricePaisa: null,
  },
  {
    id: "p-005",
    name: "Type in Practice",
    image: "/demo/products/design-handbook.svg",
    category: "E-books",
    fileType: "pdf",
    pricePaisa: bdt(790),
    discountPricePaisa: null,
  },
  {
    id: "p-006",
    name: "Pitch Deck Pro",
    image: "/demo/products/pitchdeck-pro.svg",
    category: "Presentation Templates",
    fileType: "pptx",
    pricePaisa: bdt(1590),
    discountPricePaisa: bdt(1290),
  },
]

/** Finds a demo product by id. */
export function findDemoProduct(id: string) {
  const product = demoProducts.find((item) => item.id === id)
  if (!product) throw new Error(`Unknown demo product ${id}`)
  return product
}

/** What a buyer pays for a product: the discount price when there is one. */
export function effectivePrice(
  product: Pick<DemoProduct, "pricePaisa" | "discountPricePaisa">
) {
  return product.discountPricePaisa ?? product.pricePaisa
}
