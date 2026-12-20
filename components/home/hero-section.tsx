import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import {
  HeroArtwork,
  HeroItem,
  HeroMotionProvider,
  HeroStagger,
  SearchReveal,
} from "@/components/home/hero-motion"
import { SearchField } from "@/components/shared/search-field"

const container = "mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-8"

/** Homepage hero: midnight-to-teal banner with product artwork and the overlapping search panel. */
export function HeroSection() {
  return (
    <HeroMotionProvider>
      <section
        aria-labelledby="hero-heading"
        className="relative isolate overflow-hidden bg-[image:var(--brand-hero-gradient)]"
      >
        {/* Decorative geometry (aria-hidden, non-interactive). */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute top-0 right-[24%] hidden h-full w-[26%] bg-white/[0.04] [clip-path:polygon(45%_0,100%_0,55%_100%,0_100%)] md:block" />
          <div className="absolute top-0 right-[6%] hidden h-[70%] w-[14%] bg-brand-turquoise/[0.06] [clip-path:polygon(50%_0,100%_0,50%_100%,0_100%)] md:block" />
          <div className="absolute top-12 right-[12%] size-2.5 bg-brand-turquoise/60" />
          <div className="absolute bottom-24 left-[46%] hidden size-2 bg-brand-turquoise/40 md:block" />
          <div className="absolute top-1/3 left-[3%] hidden size-1.5 bg-brand-turquoise/40 lg:block" />
        </div>

        <div
          className={`${container} relative grid items-center gap-6 pt-12 pb-10 md:pb-24 lg:grid-cols-[5fr_6fr] lg:gap-2 lg:pt-14 lg:pb-24`}
        >
          <HeroStagger className="relative z-10 flex flex-col items-start">
            <HeroItem
              as="h1"
              id="hero-heading"
              className="font-display text-[40px] leading-[1.05] font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:text-[clamp(44px,4.4vw,64px)]"
            >
              Find your next{" "}
              <span className="block text-brand-turquoise">
                creative advantage.
              </span>
            </HeroItem>

            <HeroItem
              as="p"
              className="mt-6 max-w-[34rem] text-lg leading-relaxed text-white/85 sm:text-[19px]"
            >
              Discover premium website templates, UI kits, source code,
              graphics, and e-books from independent creators.
              <br className="hidden sm:block" /> Find the right asset for your
              next project.
            </HeroItem>

            <HeroItem className="mt-8 w-full sm:w-auto">
              <Link
                href="/products"
                className="group/cta inline-flex h-14 w-full items-center justify-center gap-4 rounded-lg bg-brand-turquoise px-7 text-base font-semibold text-brand-midnight transition-colors duration-150 outline-none hover:bg-brand-turquoise-hover focus-visible:ring-2 focus-visible:ring-brand-turquoise focus-visible:ring-offset-2 focus-visible:ring-offset-brand-midnight active:bg-brand-turquoise-hover sm:w-auto sm:justify-between"
              >
                Explore Products
                <ArrowRightIcon
                  aria-hidden="true"
                  className="size-5 transition-transform duration-150 group-hover/cta:translate-x-0.5 motion-reduce:transition-none"
                />
              </Link>
            </HeroItem>
          </HeroStagger>

          {/* Lightened + edge-masked so the artwork's dark backdrop melts into the gradient. */}
          <HeroArtwork className="relative mx-auto w-full max-w-[600px] [mask-image:radial-gradient(ellipse_72%_72%_at_50%_50%,#000_58%,transparent_100%)] mix-blend-lighten lg:mx-0 lg:-my-10 lg:-mr-10 lg:max-w-none xl:-mr-16">
            <Image
              src="/assets/Banner-Image.png"
              alt="Examples of PixelMart products: a website template, a UI kit, source code and an e-book"
              width={1536}
              height={1024}
              priority
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="h-auto w-full"
            />
          </HeroArtwork>
        </div>
      </section>

      {/* Search sits in normal flow; it overlaps the hero edge from md up via negative margin. */}
      <div className={`${container} relative z-10 mt-6 pb-16 md:-mt-[42px]`}>
        <SearchReveal className="mx-auto w-full max-w-[1040px]">
          <SearchField variant="hero" />
        </SearchReveal>
      </div>
    </HeroMotionProvider>
  )
}
