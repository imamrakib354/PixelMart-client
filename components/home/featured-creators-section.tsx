import { SectionHeader } from "@/components/home/section-header"
import { CreatorCard } from "@/components/creator/creator-card"
import { Container } from "@/components/shared/container"
import { Reveal } from "@/components/shared/reveal"
import { listFeaturedSellers } from "@/lib/data/home"

/** Homepage "Featured Creators": four sellers with cover, photo, name and product count. */
export async function FeaturedCreatorsSection() {
  const creators = await listFeaturedSellers(4)
  if (creators.length === 0) return null

  return (
    <section
      aria-labelledby="featured-creators-heading"
      className="pt-8 pb-16 lg:pt-10 lg:pb-20"
    >
      <Container>
        <SectionHeader
          id="featured-creators-heading"
          title="Featured Creators"
          subtitle="Meet talented creators who publish high-quality digital products on PixelMart."
          action={{ label: "Explore products", href: "/products" }}
        />
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {creators.map((creator, index) => (
            <Reveal
              as="li"
              key={creator.sellerId}
              index={index}
              columns={4}
              className="h-full"
            >
              <CreatorCard creator={creator} />
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}
