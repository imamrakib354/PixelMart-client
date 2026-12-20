import { FeaturedCreatorsSection } from "./_components/featured-creators-section"
import { FeaturedProductsSection } from "./_components/featured-products-section"
import { HeroSection } from "./_components/hero-section"
import { TrendingProductsSection } from "./_components/trending-products-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedProductsSection />
      <TrendingProductsSection />
      <FeaturedCreatorsSection />
    </>
  )
}
