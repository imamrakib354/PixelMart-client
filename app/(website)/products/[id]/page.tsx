import type { Metadata } from "next"
import { headers } from "next/headers"
import { notFound } from "next/navigation"

import { AboutProduct } from "./_components/about-product"
import { FileDetails } from "./_components/file-details"
import { ProductBreadcrumb } from "./_components/product-breadcrumb"
import { ProductGallery } from "./_components/product-gallery"
import { PurchasePanel } from "./_components/purchase-panel"
import { ReviewsSection } from "./_components/reviews-section"
import { getDemoProductDetails, type ViewerState } from "./_lib/product-details"
import { Container } from "@/components/shared/container"
import { auth } from "@/lib/auth"

type Props = {
  params: Promise<{ id: string }>
  searchParams: Promise<{ preview?: string }>
}

// Design-only preview of the signed-in states that need orders and reviews (not built yet):
// /products/<id>?preview=purchased | reviewed | own
const previewStates: ViewerState[] = ["purchased", "reviewed", "own"]

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getDemoProductDetails((await params).id)
  return product
    ? { title: product.name, description: product.shortDescription }
    : { title: "Product not found" }
}

/**
 * Product Details (public, no login needed to view). DESIGN ONLY: demo data for the home page
 * products. Buying needs a buyer account; guests are sent to login and back to this page.
 */
export default async function ProductDetailsPage({
  params,
  searchParams,
}: Props) {
  const { id } = await params
  const { preview } = await searchParams
  const product = getDemoProductDetails(id)
  if (!product) notFound()

  const session = await auth.api.getSession({ headers: await headers() })
  const user = session?.user

  let state: ViewerState
  if (!user) state = "guest"
  else if (previewStates.includes(preview as ViewerState))
    state = preview as ViewerState
  else if (user.role === "buyer") state = "buyer"
  else state = "staff"

  return (
    <Container className="space-y-5 py-6 lg:space-y-6 lg:py-8">
      <ProductBreadcrumb name={product.name} category={product.category} />

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.45fr)_minmax(360px,1fr)] lg:gap-6">
        <ProductGallery images={product.images} name={product.name} />
        <div className="lg:sticky lg:top-24">
          <PurchasePanel product={product} state={state} />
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
