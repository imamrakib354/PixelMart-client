import { SectionHeader } from "./section-header"
import { CreatorCard } from "./creator-card"
import { Container } from "@/components/shared/container"
import { Reveal } from "@/components/shared/reveal"
import { getHome } from "../_lib/home"

/** Homepage "Featured creators": the four best selling sellers as project folders. */
export async function FeaturedCreatorsSection() {
  const { creators } = await getHome()
  if (creators.length === 0) return null

  return (
    <section
      aria-labelledby="featured-creators-heading"
      className="bg-section py-12 lg:py-16"
    >
      <Container>
        <SectionHeader
          id="featured-creators-heading"
          title="Featured creators"
          subtitle="Open a creator's folder and see what they make."
          action={{ label: "Explore products", href: "/products" }}
        />
        <ul className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 xl:grid-cols-4">
          {creators.map((creator, index) => (
            <Reveal
              as="li"
              key={creator.products[0].id}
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
