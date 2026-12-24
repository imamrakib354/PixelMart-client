import { FeaturedCard } from "./featured-card"
import { SectionHeader } from "./section-header"
import { Container } from "@/components/shared/container"
import { Reveal } from "@/components/shared/reveal"
import { getRecommended } from "@/lib/helpers/recommended"

/** "Recommended for you": only for buyers who already bought or searched for something. */
export async function RecommendedSection() {
  const { personal, products } = await getRecommended()
  if (!personal || products.length <= 4) return null

  return (
    <section aria-labelledby="recommended-heading" className="pt-12 lg:pt-16">
      <Container>
        <SectionHeader
          id="recommended-heading"
          title="Recommended for you"
          subtitle="Based on what you bought and searched for."
          action={{ label: "See all your picks", href: "/products?for=you" }}
        />
        <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {/* The first four are already in the banner. */}
          {products.slice(4, 10).map((product, index) => (
            <Reveal
              as="li"
              key={product.id}
              index={index}
              columns={3}
              className="h-full"
            >
              <FeaturedCard product={product} />
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}
