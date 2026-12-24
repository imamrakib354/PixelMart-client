import { Suspense } from "react"
import { ArrowRightIcon } from "lucide-react"

import { HeroProducts } from "./hero-products"
import { HeroItem, HeroStagger } from "./hero-motion"
import { MotionArrow, MotionLink } from "@/components/shared/motion-link"
import { SearchField } from "@/components/shared/search-field"

/** Homepage banner: the AI search in the middle with four products around it. */
export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-[#031a2a] lg:flex lg:min-h-[clamp(600px,46vw,820px)] lg:items-center"
    >
      <HeroBackground />

      <HeroStagger className="relative z-10 mx-auto flex w-full max-w-[1000px] flex-col items-center px-4 pt-14 text-center sm:px-6 lg:w-[56%] lg:px-0 lg:py-16">
        <HeroItem
          as="h1"
          id="hero-heading"
          className="font-display text-[42px] leading-[1.05] font-extrabold tracking-[-0.035em] text-white sm:text-6xl lg:text-[clamp(48px,5.1vw,88px)]"
        >
          What will you <span className="text-brand-turquoise">create?</span>
        </HeroItem>
        <HeroItem
          as="p"
          className="mt-4 text-lg text-white/85 lg:text-[clamp(17px,1.5vw,24px)]"
        >
          Find the right templates, UI kits and code for your next build.
        </HeroItem>

        <HeroItem className="mt-9 w-full">
          <SearchField variant="dark" />
        </HeroItem>

        <HeroItem className="mt-9">
          <MotionLink
            href="/products"
            className="inline-flex items-center gap-2.5 rounded-sm text-lg font-semibold text-brand-turquoise underline-offset-8 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-brand-turquoise"
          >
            Explore all products
            <MotionArrow>
              <ArrowRightIcon className="size-5" />
            </MotionArrow>
          </MotionLink>
        </HeroItem>
      </HeroStagger>

      {/* The banner shows at once; the products join as soon as they are loaded. */}
      <Suspense fallback={<div className="h-30 sm:h-49 lg:hidden" />}>
        <HeroProducts />
      </Suspense>
    </section>
  )
}

/** Decoration only: dots in the corners and a turquoise light rising from the bottom edge. */
function HeroBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_75%_at_50%_45%,#06384a_0%,transparent_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle,rgb(84_225_208/0.22)_1px,transparent_1.4px)] [mask-image:radial-gradient(ellipse_48%_85%_at_50%_50%,transparent_55%,#000)] bg-[length:18px_18px]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_42%_at_50%_108%,rgb(27_214_184/0.85)_0%,rgb(9_140_132/0.45)_45%,transparent_100%)]" />
      <svg
        viewBox="0 0 1600 400"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-1/2 w-full"
      >
        <defs>
          <filter id="hero-glow" x="-10%" y="-50%" width="120%" height="200%">
            <feGaussianBlur stdDeviation="13" />
          </filter>
        </defs>
        <g
          fill="none"
          stroke="#2ff0d0"
          strokeWidth="9"
          filter="url(#hero-glow)"
        >
          <path d="M360 170C520 330 660 380 800 430" opacity="0.6" />
          <path d="M1240 170C1080 330 940 380 800 430" opacity="0.6" />
          <path d="M180 330C420 350 620 390 800 460" opacity="0.4" />
          <path d="M1420 330C1180 350 980 390 800 460" opacity="0.4" />
        </g>
      </svg>
    </div>
  )
}
