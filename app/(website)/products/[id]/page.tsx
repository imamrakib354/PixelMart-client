import { cache } from "react"
import type { Metadata } from "next"
import { headers } from "next/headers"
import { notFound, redirect } from "next/navigation"

import { AboutProduct } from "./_components/about-product"
import { FileDetails } from "./_components/file-details"
import { ProductBreadcrumb } from "./_components/product-breadcrumb"
import { ProductGallery } from "./_components/product-gallery"
import { PurchasePanel } from "./_components/purchase-panel"
import { ReviewsSection } from "./_components/reviews-section"
import type { ViewerState } from "./_lib/product-details"
import { Container } from "@/components/shared/container"
import { getPurchaseDate } from "@/lib/actions/payment"
import { getProductDetails } from "@/lib/actions/product"
import { auth } from "@/lib/auth"

type Props = {
  params: Promise<{ id: string }>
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
export default async function ProductDetailsPage({ params }: Props) {
  const { id } = await params
  // The home page still shows demo products (p-001 ...). They cannot be bought, so open Explore.
  if (/^p-\d+$/.test(id)) redirect("/products")

  const product = await loadProduct(id)
  if (!product) notFound()

  const session = await auth.api.getSession({ headers: await headers() })
  const user = session?.user

  // Ownership comes from a verified paid order in the database, never from the URL.
  const purchasedAt =
    user?.role === "buyer" ? await getPurchaseDate(product.id) : null

  let state: ViewerState
  if (!user) state = "guest"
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
            purchasedAt={purchasedAt}
          />
        </div>
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.45fr)_minmax(360px,1fr)] lg:gap-6">
        <AboutProduct product={product} />
        <FileDetails product={product} />
      </div>

      <ReviewsSection product={product} state={state} />
    </Container>
  )
}
