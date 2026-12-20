import { SectionHeader } from "@/components/home/section-header"
import { ProductCard } from "@/components/product/product-card"
import { Container } from "@/components/shared/container"
import { Reveal } from "@/components/shared/reveal"
import { listFeaturedProducts } from "@/lib/data/home"

/** Homepage "Featured Products": six approved products in a responsive 3-column grid. */
export async function FeaturedProductsSection() {
  const products = await listFeaturedProducts(6)
  if (products.length === 0) return null

  return (
    <section
      aria-labelledby="featured-products-heading"
      className="py-8 lg:py-10"
    >
      <Container>
        <SectionHeader
          id="featured-products-heading"
          title="Featured Products"
          subtitle="Handpicked digital assets from talented creators on PixelMart."
          action={{
            label: "View all products",
            href: "/products",
            variant: "solid",
          }}
        />
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {products.map((product, index) => (
            <Reveal
              as="li"
              key={product.id}
              index={index}
              columns={3}
              className="h-full"
            >
              <ProductCard product={product} />
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}
