import Link from "next/link"

import { HeroArtwork } from "./hero-artwork"
import { HeroItem, HeroStagger } from "./hero-motion"
import { HeroPrompt } from "./hero-prompt"

/** Homepage hero: the AI prompt in the middle, with product artwork around it. */
export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="group/hero relative isolate overflow-hidden bg-background text-foreground"
    >
      <HeroBackground />

      <div className="relative mx-auto flex w-full max-w-[1600px] flex-col items-center justify-center gap-10 px-4 pt-12 pb-12 sm:px-6 sm:pt-16 xl:min-h-[720px] xl:py-14">
        <HeroStagger className="relative z-10 w-full max-w-[640px] text-center">
          <HeroItem
            as="h1"
            id="hero-heading"
            className="font-display text-[44px] leading-[0.98] font-extrabold tracking-[-0.045em] text-balance sm:text-7xl xl:text-[80px]"
          >
            What are you building{" "}
            <span className="dark:text-primary">next?</span>
          </HeroItem>
          <HeroItem
            as="p"
            className="mx-auto mt-5 max-w-[31em] text-lg text-balance text-muted-foreground"
          >
            Describe it in your own words. PixelMart AI finds the templates, UI
            kits, code and graphics that fit.
          </HeroItem>
          <HeroItem className="mt-8 text-left">
            <HeroPrompt />
          </HeroItem>
          <HeroItem className="mt-6 text-muted-foreground">
            Just looking?{" "}
            <Link
              href="/products"
              className="rounded-sm font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4 outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
            >
              Browse all products
            </Link>
          </HeroItem>
        </HeroStagger>

        <HeroArtwork className="w-full max-w-[620px] xl:max-w-none" />
      </div>
    </section>
  )
}

// Coloured squares of the 48px grid, counted from the middle and the top: [column, row, colour].
const pixels = [
  [-14, 6, "bg-primary/10"],
  [-13, 7, "bg-brand-turquoise/35"],
  [-9, 1, "bg-brand-turquoise/25"],
  [-8, 7, "bg-primary/8"],
  [-8, 8, "bg-brand-turquoise/30"],
  [7, 2, "bg-primary/8"],
  [8, 1, "bg-brand-turquoise/35"],
  [8, 11, "bg-brand-turquoise/25"],
  [12, 6, "bg-brand-turquoise/30"],
  [13, 7, "bg-primary/10"],
] as const

/** Decoration only: soft mint light, a fine grid and a few pixels, like the logo. */
function HeroBackground() {
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_45%_60%_at_12%_30%,#c9f1ea,transparent),radial-gradient(ellipse_40%_60%_at_90%_60%,#cdeef3,transparent),radial-gradient(ellipse_40%_45%_at_80%_5%,#e2f6ee,transparent)] dark:bg-[radial-gradient(ellipse_45%_60%_at_12%_30%,#0b3f45,transparent),radial-gradient(ellipse_40%_60%_at_90%_60%,#0a3546,transparent)]" />
      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_46%_60%_at_50%_45%,transparent_35%,#000)]">
        <div className="absolute inset-0 bg-[linear-gradient(rgb(0_124_121/0.06)_1px,transparent_1px),linear-gradient(90deg,rgb(0_124_121/0.06)_1px,transparent_1px)] bg-[length:48px_48px] bg-[position:50%_0] dark:bg-[linear-gradient(rgb(84_225_208/0.07)_1px,transparent_1px),linear-gradient(90deg,rgb(84_225_208/0.07)_1px,transparent_1px)]" />
        {pixels.map(([column, row, color]) => (
          <span
            key={`${column} ${row}`}
            className={`absolute left-1/2 size-12 ${color}`}
            style={{ marginLeft: column * 48 - 24, top: row * 48 }}
          />
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-b from-transparent to-background" />
    </div>
  )
}
