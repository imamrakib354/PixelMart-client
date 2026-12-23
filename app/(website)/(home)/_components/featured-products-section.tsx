import { FeaturedCard } from "./featured-card"
import { SectionHeader } from "./section-header"
import { Container } from "@/components/shared/container"
import { Reveal } from "@/components/shared/reveal"
import { getHome } from "../_lib/home"

/** Homepage "Featured products": the six best rated products in a responsive 3-column grid. */
export async function FeaturedProductsSection() {
  const { featured: products } = await getHome()
  if (products.length === 0) return null

  return (
    <section
      aria-labelledby="featured-products-heading"
      className="py-12 lg:py-16"
    >
      <Container>
        <SectionHeader
          id="featured-products-heading"
          title="Featured products"
          subtitle="Top-rated digital assets from independent creators."
          action={{ label: "View all products", href: "/products" }}
        />
        <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {products.map((product, index) => (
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
