import { FeaturedCreatorsSection } from "./_components/featured-creators-section"
import { FeaturedProductsSection } from "./_components/featured-products-section"
import { HeroSection } from "./_components/hero-section"
import { RecentlyAddedSection } from "./_components/recently-added-section"
import { RecommendedSection } from "./_components/recommended-section"
import { ReviewsSection } from "./_components/reviews-section"
import { SellerCtaSection } from "./_components/seller-cta-section"
import { TrendingProductsSection } from "./_components/trending-products-section"
import { WhySection } from "./_components/why-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <RecommendedSection />
      <FeaturedProductsSection />
      <TrendingProductsSection />
      <RecentlyAddedSection />
      <ReviewsSection />
      <FeaturedCreatorsSection />
      <WhySection />
      <SellerCtaSection />
    </>
  )
}
