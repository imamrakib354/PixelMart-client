import { FeaturedCreatorsSection } from "@/components/home/featured-creators-section"
import { FeaturedProductsSection } from "@/components/home/featured-products-section"
import { HeroSection } from "@/components/home/hero-section"
import { TrendingProductsSection } from "@/components/home/trending-products-section"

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
