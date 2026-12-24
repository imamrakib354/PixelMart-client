import { ExploreHeroArt } from "./explore-hero-art"
import { SearchField } from "@/components/shared/search-field"

/** Explore header: tinted banner with the title, the AI search and 3D artwork. */
export function ExploreHero() {
  return (
    <section
      aria-labelledby="explore-heading"
      className="relative isolate overflow-hidden rounded-3xl border border-border/70 bg-gradient-to-br from-[#d9f4ef] via-[#e8f7f4] to-[#f2fbf9] px-5 py-8 sm:px-10 sm:py-12 lg:px-14 dark:from-[#0b2d35] dark:via-[#0c232f] dark:to-[#0d1b27]"
    >
      {/* Dotted grid fading out towards the left. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle,rgb(0_124_121/0.18)_1.2px,transparent_1.4px)] [mask-image:linear-gradient(to_left,#000,transparent_75%)] bg-[length:22px_22px] dark:bg-[radial-gradient(circle,rgb(84_225_208/0.16)_1.2px,transparent_1.4px)]"
      />

      <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-10">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-card/80 px-3 py-1 text-sm font-semibold text-primary ring-1 ring-ring/15">
            <span className="size-2 rounded-full bg-brand-turquoise" />
            Fresh assets from independent creators
          </p>
          <h1
            id="explore-heading"
            className="mt-4 font-display text-4xl leading-[1.05] font-extrabold tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[56px]"
          >
            Explore digital products<span className="text-primary">.</span>
          </h1>
          <p className="mt-3 max-w-xl text-base text-muted-foreground sm:text-lg">
            Templates, UI kits, source code, graphics and e-books, ready to
            download and use in your next project.
          </p>

          <SearchField className="mt-6 max-w-2xl" />
        </div>

        <ExploreHeroArt />
      </div>
    </section>
  )
}
