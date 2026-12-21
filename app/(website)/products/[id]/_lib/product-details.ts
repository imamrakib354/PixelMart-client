import { demoProducts } from "@/lib/data/demo/products"
import type { ProductFileType } from "@/lib/types/productTypes"

// Product Details page: DESIGN ONLY. Demo details are built from the home page demo products
// (`p-001` … `p-010`) and will be replaced by GET /products/:id and its reviews later.

/** What the viewer can do on this page. */
export type ViewerState =
  /** Not signed in: buying sends them to login and back. */
  | "guest"
  /** Signed-in buyer who has not bought this product. */
  | "buyer"
  /** Bought it, no review yet. */
  | "purchased"
  /** Bought it and already reviewed it (can edit or delete). */
  | "reviewed"
  /** The seller who owns this product: cannot buy or review it. */
  | "own"
  /** Another seller or an admin: only buyer accounts can purchase. */
  | "staff"

export type ProductReview = {
  id: string
  name: string
  image: string | null
  rating: number
  comment: string
  /** ISO date. */
  createdAt: string
}

export type ProductDetails = {
  id: string
  name: string
  category: { name: string; slug: string }
  shortDescription: string
  /** Paragraphs of the full description. */
  fullDescription: string[]
  /** Thumbnail first, then the preview images. */
  images: string[]
  pricePaisa: number
  discountPricePaisa: number | null
  seller: { name: string; slug: string; image: string | null; products: number }
  averageRating: number
  totalReviews: number
  /** Number of reviews for 5, 4, 3, 2 and 1 stars. */
  ratingBreakdown: [number, number, number, number, number]
  reviews: ProductReview[]
  fileType: ProductFileType
  fileSize: number
  tags: string[]
  /** ISO dates. */
  createdAt: string
  updatedAt: string
}

/** Program that opens each file type (shown in File details). */
export const opensWith: Record<ProductFileType, string> = {
  zip: "Any ZIP tool",
  pdf: "Any PDF reader",
  fig: "Figma",
  psd: "Adobe Photoshop",
  pptx: "PowerPoint, Keynote",
}

const allImages = [
  "/demo/products/nexus-saas.svg",
  "/demo/products/orbit-ui.svg",
  "/demo/products/taskflow.svg",
  "/demo/products/forma-illustrations.svg",
  "/demo/products/design-handbook.svg",
  "/demo/products/pitchdeck-pro.svg",
  "/demo/trending/lumen.svg",
  "/demo/trending/iconly-pro.svg",
  "/demo/trending/devkit.svg",
  "/demo/trending/brandkit.svg",
]

const fileByCategory: Record<string, { type: ProductFileType; size: number }> =
  {
    "website-templates": { type: "zip", size: 18_600_000 },
    "ui-kits": { type: "fig", size: 12_400_000 },
    "source-code": { type: "zip", size: 9_800_000 },
    graphics: { type: "psd", size: 41_200_000 },
    "e-books": { type: "pdf", size: 6_300_000 },
    "presentation-templates": { type: "pptx", size: 24_700_000 },
  }

const tagsByCategory: Record<string, string[]> = {
  "website-templates": [
    "Next.js",
    "Tailwind CSS",
    "Landing page",
    "Responsive",
  ],
  "ui-kits": ["Figma", "Design system", "Components", "Auto layout"],
  "source-code": ["React", "TypeScript", "Node.js", "Starter"],
  graphics: ["Photoshop", "Illustration", "Branding", "Print ready"],
  "e-books": ["Design", "Guide", "PDF", "Beginner friendly"],
  "presentation-templates": ["PowerPoint", "Pitch deck", "Startup", "Editable"],
}

const demoReviews: ProductReview[] = [
  {
    id: "r-1",
    name: "Aisha Khan",
    image: "/demo/avatars/mina-rahman.svg",
    rating: 5,
    comment:
      "Everything was organised and easy to customise. I had my first screen ready in an afternoon.",
    createdAt: "2026-12-20T10:00:00.000Z",
  },
  {
    id: "r-2",
    name: "Tanvir Hasan",
    image: null,
    rating: 5,
    comment:
      "Clean files and clear naming. The documentation answered every question I had.",
    createdAt: "2026-12-18T10:00:00.000Z",
  },
  {
    id: "r-3",
    name: "Nusrat Jahan",
    image: null,
    rating: 4,
    comment:
      "Great value for the price. A couple more examples would make it perfect, but I would buy from this seller again.",
    createdAt: "2026-12-11T10:00:00.000Z",
  },
]

/** Demo details for a home page product id, or null when the id is unknown. */
export function getDemoProductDetails(id: string): ProductDetails | null {
  const index = demoProducts.findIndex((product) => product.id === id)
  if (index === -1) return null
  const product = demoProducts[index]
  const file = fileByCategory[product.category.slug] ?? {
    type: "zip" as const,
    size: 8_000_000,
  }
  const count = product.ratingCount
  const five = Math.round(count * 0.82)
  const four = Math.round(count * 0.12)
  const three = Math.round(count * 0.04)
  const two = Math.round(count * 0.01)

  return {
    id: product.id,
    name: product.name,
    category: product.category,
    shortDescription:
      "Organised, editable files with clear notes. Download it once and use it in your next project straight away.",
    fullDescription: [
      `${product.name} gives you a complete, ready-to-use starting point. Every file is organised, named clearly and built to be edited without hunting through layers or folders.`,
      "Use it for client work or your own projects. Colours, fonts and content are easy to change, and the included notes explain how everything fits together.",
    ],
    images: [
      product.thumbnail.url,
      ...[1, 2, 3].map((step) => allImages[(index + step) % allImages.length]),
    ],
    pricePaisa: product.pricePaisa,
    discountPricePaisa: product.discountPricePaisa,
    seller: {
      name: product.seller.storeName,
      slug: product.seller.storeSlug,
      image: product.seller.image ?? null,
      products: 6 + index,
    },
    averageRating: product.ratingAverage,
    totalReviews: count,
    ratingBreakdown: [
      five,
      four,
      three,
      two,
      Math.max(0, count - five - four - three - two),
    ],
    reviews: demoReviews,
    fileType: file.type,
    fileSize: file.size,
    tags: tagsByCategory[product.category.slug] ?? ["Digital asset"],
    createdAt: "2026-11-02T10:00:00.000Z",
    updatedAt: "2026-12-16T10:00:00.000Z",
  }
}
