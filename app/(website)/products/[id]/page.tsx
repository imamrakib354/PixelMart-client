import { cache } from "react"
import type { Metadata } from "next"
import { headers } from "next/headers"
import { notFound } from "next/navigation"

import { AboutProduct } from "./_components/about-product"
import { FileDetails } from "./_components/file-details"
import { ProductBreadcrumb } from "./_components/product-breadcrumb"
import { ProductGallery } from "./_components/product-gallery"
import { PurchasePanel } from "./_components/purchase-panel"
import { ReviewsSection } from "./_components/reviews-section"
import type { ViewerState } from "./_lib/product-details"
import { Container } from "@/components/shared/container"
import { getCartIds } from "@/lib/actions/cart"
import { getPurchaseDate } from "@/lib/actions/payment"
import { getProductDetails } from "@/lib/actions/product"
import { getProductReviews, getReviewEligibility } from "@/lib/actions/reviews"
import { auth } from "@/lib/auth"
import type { ListQuery } from "@/lib/types/orderTypes"

type Props = {
  params: Promise<{ id: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

// The metadata and the page need the same product: load it once per request.
const loadProduct = cache(getProductDetails)

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await loadProduct((await params).id)
  return product
    ? { title: product.name, description: product.shortDescription }
    : { title: "Product not found" }
}

/**
 * Product Details (public, no login needed to view): one approved product from the database.
 * Buying needs a buyer account; guests are sent to login and then continue to checkout.
 */
export default async function ProductDetailsPage({
  params,
  searchParams,
}: Props) {
  const { id } = await params
  const product = await loadProduct(id)
  if (!product) notFound()

  const session = await auth.api.getSession({ headers: await headers() })
  const user = session?.user

  // The review filters live in the URL: ?rating=5&period=30&sort=highest
  const query = await searchParams
  const filters: ListQuery = {}
  for (const name of ["rating", "period", "sort"]) {
    const value = query[name]
    if (typeof value === "string") filters[name] = value
  }

  // Ownership comes from a verified paid order in the database, never from the URL.
  // The same goes for the review: the API says whether this buyer has one.
  const isBuyer = user?.role === "buyer"
  const [purchasedAt, eligibility, cartIds, reviews] = await Promise.all([
    isBuyer ? getPurchaseDate(product.id) : null,
    isBuyer ? getReviewEligibility(product.id) : null,
    isBuyer ? getCartIds() : ([] as string[]),
    getProductReviews(product.id, filters),
  ])
  const myReview =
    eligibility && eligibility.error === undefined ? eligibility.review : null

  let state: ViewerState
  if (!user) state = "guest"
  else if (myReview?.status === "removed") state = "removed"
  else if (myReview) state = "reviewed"
  else if (purchasedAt) state = "purchased"
  else if (user.role === "buyer") state = "buyer"
  else if (user.id === product.seller.id) state = "own"
  else state = "staff"

  return (
    <Container className="space-y-5 py-6 lg:space-y-6 lg:py-8">
      <ProductBreadcrumb name={product.name} category={product.category} />

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.45fr)_minmax(360px,1fr)] lg:gap-6">
        <ProductGallery
          images={[
            ...new Set([product.thumbnailUrl, ...product.previewImages]),
          ]}
          name={product.name}
        />
        <div className="lg:sticky lg:top-24">
          <PurchasePanel
            product={product}
            state={state}
            inCart={cartIds.includes(product.id)}
            purchasedAt={purchasedAt}
          />
        </div>
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.45fr)_minmax(360px,1fr)] lg:gap-6">
        <AboutProduct product={product} />
        <FileDetails product={product} />
      </div>

      <ReviewsSection
        product={product}
        state={state}
        myReview={myReview}
        result={reviews}
        filters={filters}
      />
    </Container>
  )
}
