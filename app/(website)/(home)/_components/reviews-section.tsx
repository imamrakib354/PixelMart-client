import { ReviewsSlider } from "./reviews-slider"
import { Container } from "@/components/shared/container"
import { getHomeReviews } from "../_lib/home"

/** Homepage "What buyers say": the best review of each of the four best rated products. */
export async function ReviewsSection() {
  const { products, isSample } = await getHomeReviews()
  if (products.length === 0) return null

  return (
    <section aria-labelledby="buyer-reviews-heading" className="py-12 lg:py-16">
      <Container>
        <ReviewsSlider products={products} />
        {isSample && (
          <p className="mt-3 text-right text-xs text-muted-foreground">
            Sample reviews. Real ones appear here once buyers publish them.
          </p>
        )}
      </Container>
    </section>
  )
}
