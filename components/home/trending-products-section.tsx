import { SectionHeader } from "@/components/home/section-header"
import { CompactProductCard } from "@/components/product/compact-product-card"
import { Container } from "@/components/shared/container"
import { Reveal } from "@/components/shared/reveal"
import { listTrendingProducts } from "@/lib/data/home"

/** Homepage "Trending Products": approved products ranked by total sales, in a 2-column list. */
export async function TrendingProductsSection() {
  const products = await listTrendingProducts(4)
  if (products.length === 0) return null

  return (
    <section
      aria-labelledby="trending-products-heading"
      className="py-8 lg:py-10"
    >
      <Container>
        <SectionHeader
          id="trending-products-heading"
          title="Trending Products"
          subtitle="Popular digital products that creators are loving right now."
          action={{ label: "View all", href: "/products?sort=best_selling" }}
        />
        <ol className="mt-8 grid gap-4 lg:grid-cols-2 lg:gap-5">
          {products.map((product, index) => (
            <Reveal
              as="li"
              key={product.id}
              index={index}
              columns={2}
              className="h-full"
            >
              <CompactProductCard product={product} rank={index + 1} />
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  )
}
