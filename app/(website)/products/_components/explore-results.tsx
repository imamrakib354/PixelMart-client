import Link from "next/link"
import { PackageSearchIcon, TriangleAlertIcon } from "lucide-react"

import { ExplorePagination } from "./explore-pagination"
import { ExploreProductCard } from "@/components/product/explore-product-card"
import { exploreHref } from "../_lib/explore"
import { Reveal } from "@/components/shared/reveal"
import { getPublicProducts } from "@/lib/actions/product"
import { formatCount } from "@/lib/format"
import type { PublicProductsQuery } from "@/lib/types/productTypes"

const stateCard =
  "flex flex-col items-center rounded-3xl border border-dashed border-border bg-card px-6 py-14 text-center"
const stateButton =
  "mt-6 inline-flex h-11 items-center rounded-lg bg-primary px-5 text-base font-semibold text-primary-foreground outline-none hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"

/** Fetches one page of approved products from the API and shows the count, grid and pagination. */
export async function ExploreResults({
  query,
  params,
}: {
  query: PublicProductsQuery
  params: string
}) {
  const result = await getPublicProducts(query)

  if (result.error !== undefined) {
    return (
      <div role="alert" className={stateCard}>
        <TriangleAlertIcon
          aria-hidden="true"
          className="size-10 text-warning"
        />
        <h2 className="mt-4 font-display text-xl font-bold text-foreground">
          Products could not be loaded
        </h2>
        <p className="mt-2 max-w-md text-muted-foreground">{result.error}</p>
        <Link href="/products" className={stateButton}>
          Reset filters
        </Link>
      </div>
    )
  }

  const { products, total, page, limit, totalPages } = result

  if (products.length === 0) {
    // Past the last page (e.g. an old link) but products exist.
    if (total > 0) {
      return (
        <div className={stateCard}>
          <h2 className="font-display text-xl font-bold text-foreground">
            This page is empty
          </h2>
          <p className="mt-2 text-muted-foreground">
            There are only {totalPages} {totalPages === 1 ? "page" : "pages"} of
            results.
          </p>
          <Link
            href={exploreHref(params, { page: String(totalPages) })}
            className={stateButton}
          >
            Go to the last page
          </Link>
        </div>
      )
    }
    return (
      <div className={stateCard}>
        <PackageSearchIcon
          aria-hidden="true"
          className="size-12 text-primary"
          strokeWidth={1.5}
        />
        <h2 className="mt-4 font-display text-xl font-bold text-foreground">
          No products found
        </h2>
        <p className="mt-2 max-w-md text-muted-foreground">
          Try another search, or remove some filters to see more products.
        </p>
        {params && (
          <Link
            href={exploreHref(params, {
              search: null,
              category: null,
              minPrice: null,
              maxPrice: null,
              rating: null,
              fileType: null,
            })}
            className={stateButton}
          >
            Clear filters
          </Link>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <p className="text-base font-semibold text-foreground">
        {formatCount(total)} {total === 1 ? "product" : "products"} found
      </p>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {products.map((product, index) => (
          <Reveal
            as="li"
            key={product.id}
            index={index}
            columns={3}
            className="h-full"
          >
            <ExploreProductCard product={product} />
          </Reveal>
        ))}
      </ul>
      <ExplorePagination
        page={page}
        limit={limit}
        total={total}
        totalPages={totalPages}
        params={params}
      />
    </div>
  )
}
