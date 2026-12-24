import { Suspense } from "react"
import type { Metadata } from "next"

import { ActiveFilters } from "./_components/active-filters"
import { AiResults } from "./_components/ai-results"
import { CategoryChips } from "./_components/category-chips"
import { ExploreHero } from "./_components/explore-hero"
import { ExploreResults } from "./_components/explore-results"
import { FilterBar } from "./_components/filter-bar"
import { ProductGridSkeleton } from "./_components/product-grid-skeleton"
import { RecommendedResults } from "./_components/recommended-results"
import { readExploreQuery, toQueryString } from "./_lib/explore"
import { Container } from "@/components/shared/container"
import { getCategories } from "@/lib/actions/product"

export const metadata: Metadata = {
  title: "Explore Products",
  description:
    "Browse approved website templates, UI kits, source code, graphics and e-books from independent creators on PixelMart.",
}

/**
 * Explore Products (public, no login). The URL query string holds the search, filters, sort and
 * page; the API returns only approved products and does the filtering, sorting and paging.
 * The AI search opens `?ai=<id>` and an empty search opens `?for=you` (recommended products). Both
 * replace the normal list; any category link leads back to normal browsing.
 */
export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const urlParams = await searchParams
  const aiSearchId = typeof urlParams.ai === "string" ? urlParams.ai : ""
  const query = readExploreQuery(urlParams)
  const params = toQueryString(query)
  const categories = await getCategories()

  return (
    <Container className="space-y-6 py-6 lg:py-8">
      <ExploreHero />
      <CategoryChips
        categories={categories}
        selected={query.category}
        params={params}
      />
      {aiSearchId ? (
        <section aria-label="AI suggestions">
          <AiResults key={aiSearchId} id={aiSearchId} />
        </section>
      ) : urlParams.for === "you" ? (
        <section aria-label="Recommended products">
          <Suspense fallback={<ProductGridSkeleton />}>
            <RecommendedResults />
          </Suspense>
        </section>
      ) : (
        <>
          <FilterBar query={query} params={params} />
          <ActiveFilters
            query={query}
            params={params}
            categories={categories}
          />

          {/* A new key on every URL change shows the skeleton while the next page loads. */}
          <section aria-label="Products">
            <Suspense key={params} fallback={<ProductGridSkeleton />}>
              <ExploreResults query={query} params={params} />
            </Suspense>
          </section>
        </>
      )}
    </Container>
  )
}
