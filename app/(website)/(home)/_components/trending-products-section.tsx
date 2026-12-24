import { SectionHeader } from "./section-header"
import { TrendingShowcase } from "./trending-showcase"
import { Container } from "@/components/shared/container"
import { getHome } from "../_lib/home"

/** Homepage "Trending now": the five most bought products this month, one of them shown in detail. */
export async function TrendingProductsSection() {
  const { trending: products } = await getHome()
  if (products.length === 0) return null

  return (
    <section
      aria-labelledby="trending-products-heading"
      className="bg-accent/60 py-12 lg:py-16 dark:bg-linear-to-b dark:from-[#0a2028] dark:to-[#0b2a2f]"
    >
      <Container>
        <SectionHeader
          id="trending-products-heading"
          title="Trending now"
          subtitle="The most bought products this month, updated after every paid order."
          action={{
            label: "See best sellers",
            href: "/products?sort=best-selling",
          }}
        />
        <TrendingShowcase products={products} />
      </Container>
    </section>
  )
}
