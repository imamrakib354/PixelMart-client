import { cache } from "react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { SellerHeader } from "./_components/seller-header"
import { ExploreProductCard } from "@/components/product/explore-product-card"
import { Container } from "@/components/shared/container"
import { getPublicProducts } from "@/lib/actions/product"
import { getPublicSeller } from "@/lib/actions/seller"

type Props = {
  params: Promise<{ id: string }>
  searchParams: Promise<{ page?: string | string[] }>
}

const PRODUCTS_PER_PAGE = 12

const pageLinkClass =
  "inline-flex h-11 items-center rounded-lg border border-border bg-card px-5 font-semibold text-foreground transition-colors outline-none hover:border-primary/50 hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"

// The metadata and the page need the same seller: load it once per request.
const loadSeller = cache(getPublicSeller)

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const seller = await loadSeller((await params).id)
  return seller
    ? { title: seller.storeName, description: seller.about }
    : { title: "Seller not found" }
}

/** A seller's public profile with their approved products, e.g. /sellers/<id>?page=2 */
export default async function SellerPage({ params, searchParams }: Props) {
  const { id } = await params
  const seller = await loadSeller(id)
  if (!seller) notFound()

  const page = Math.max(1, Math.floor(Number((await searchParams).page)) || 1)
  const result = await getPublicProducts(
    { seller: id, page: String(page) },
    PRODUCTS_PER_PAGE
  )

  return (
    <Container className="space-y-8 py-6 lg:py-8">
      <SellerHeader seller={seller} />

      <section aria-labelledby="seller-products" className="space-y-5">
        <h2
          id="seller-products"
          className="font-display text-2xl font-extrabold tracking-tight text-foreground"
        >
          Products by {seller.storeName}
        </h2>

        {result.error !== undefined ? (
          <p role="alert" className="text-destructive">
            {result.error}
          </p>
        ) : result.products.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-border bg-card px-6 py-12 text-center text-muted-foreground">
            There are no products to show here yet.
          </p>
        ) : (
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {result.products.map((product) => (
              <li key={product.id}>
                <ExploreProductCard product={product} />
              </li>
            ))}
          </ul>
        )}

        {result.error === undefined && result.totalPages > 1 && (
          <nav
            aria-label="Pagination"
            className="flex items-center justify-center gap-4"
          >
            {page > 1 && (
              <Link
                href={`/sellers/${id}?page=${page - 1}`}
                className={pageLinkClass}
              >
                Previous
              </Link>
            )}
            <span className="text-muted-foreground">
              Page {page} of {result.totalPages}
            </span>
            {page < result.totalPages && (
              <Link
                href={`/sellers/${id}?page=${page + 1}`}
                className={pageLinkClass}
              >
                Next
              </Link>
            )}
          </nav>
        )}
      </section>
    </Container>
  )
}
