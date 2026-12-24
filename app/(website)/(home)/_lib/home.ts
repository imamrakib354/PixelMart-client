import { cache } from "react"

import { sampleReviews } from "@/lib/data/demo/reviews"
import { publicFetch } from "@/lib/helpers/api-fetch"
import { getRecommended } from "@/lib/helpers/recommended"
import type { HomeProduct, PublicProduct } from "@/lib/types/productTypes"

// Homepage data. The API ranks everything (GET /home), so the sections only show what they get.

/** `monthSales`: how many times it was bought this month. */
export type TrendingProduct = HomeProduct & { monthSales: number }

export type HomeReview = {
  id: string
  rating: number
  comment: string
  reviewer: { name: string; image: string | null }
  createdAt: string | null
}

export type ReviewedProduct = HomeProduct & { review: HomeReview }

export type FeaturedCreator = {
  name: string
  image: string | null
  productCount: number
  totalSales: number
  /** Average of all their reviews, or null when there are none. */
  rating: number | null
  categories: string[]
  /** Their three best selling products. */
  products: Pick<PublicProduct, "id" | "name" | "thumbnailUrl" | "fileType">[]
}

type HomeData = {
  /** Six, best average rating first; equal ratings by number of sales. */
  featured: HomeProduct[]
  /** Five, most bought this month first. */
  trending: TrendingProduct[]
  /** Five, newest first. */
  recent: HomeProduct[]
  /** The four best rated products, each with its best and most recent review. */
  reviewed: ReviewedProduct[]
  /** Four, most sales first. */
  creators: FeaturedCreator[]
}

/** One request for the whole page: `cache` shares the answer between the sections. */
export const getHome = cache(async (): Promise<HomeData> => {
  try {
    const response = await publicFetch("/home")
    if (response.ok) return await response.json()
  } catch {
    // The API cannot be reached: the sections without data are not shown.
  }
  return { featured: [], trending: [], recent: [], reviewed: [], creators: [] }
})

/** The buyer reviews, or labelled samples while nobody has published one. */
export async function getHomeReviews() {
  const { reviewed, featured } = await getHome()
  if (reviewed.length > 0) return { products: reviewed, isSample: false }

  const products: ReviewedProduct[] = featured
    .slice(0, sampleReviews.length)
    .map((product, index) => ({
      ...product,
      review: { ...sampleReviews[index], createdAt: null },
    }))
  return { products, isSample: true }
}

/** The four products around the banner: the buyer's best picks, or this month's popular products. */
export async function getHeroProducts() {
  const { personal, products } = await getRecommended()
  if (personal) return products.slice(0, 4)

  const { trending, featured } = await getHome()
  const others = featured.filter(
    (product) => !trending.some((item) => item.id === product.id)
  )
  return [...trending, ...others].slice(0, 4)
}
