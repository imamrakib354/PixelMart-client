import Link from "next/link"

import { ExploreProductCard } from "@/components/product/explore-product-card"
import { getRecommended } from "@/lib/helpers/recommended"

/** Explore with `?for=you`: the buyer's own picks, or popular products for everyone else. */
export async function RecommendedResults() {
  const { personal, products } = await getRecommended()

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
            {personal ? "Recommended for you" : "Popular products"}
          </h2>
          <p className="mt-1 text-muted-foreground">
            {products.length === 0
              ? "Products could not be loaded. Please try again."
              : personal
                ? "Based on what you bought and searched for."
                : "Sign in as a buyer and search to get your own picks here."}
          </p>
        </div>
        <Link
          href="/products"
          className="rounded-sm font-semibold text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
        >
          Browse all products
        </Link>
      </div>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {products.map((product) => (
          <li key={product.id}>
            <ExploreProductCard product={product} />
          </li>
        ))}
      </ul>
    </div>
  )
}
