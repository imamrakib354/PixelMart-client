import Link from "next/link"

import { ExploreHeroArt } from "./explore-hero-art"
import { exploreHref } from "../_lib/explore"
import { SearchField } from "@/components/shared/search-field"

const popularSearches = ["Figma", "React", "Dashboard", "Icons", "Landing page"]

/** Explore header: mint banner with the title, the search field, quick searches and 3D artwork. */
export function ExploreHero({
  search,
  params,
}: {
  /** Current `search` param. */
  search: string
  /** Current query string; the search keeps the other filters and the sort. */
  params: string
}) {
  return (
    <section
      aria-labelledby="explore-heading"
      className="relative isolate overflow-hidden rounded-3xl border border-brand-border/70 bg-gradient-to-br from-[#d9f4ef] via-[#e8f7f4] to-[#f2fbf9] px-5 py-8 sm:px-10 sm:py-12 lg:px-14"
    >
      {/* Dotted grid fading out towards the left. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle,rgb(0_124_121/0.18)_1.2px,transparent_1.4px)] [mask-image:linear-gradient(to_left,#000,transparent_75%)] bg-[length:22px_22px]"
      />

      <div className="grid items-center gap-6 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-10">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-sm font-semibold text-brand-teal ring-1 ring-brand-teal/15">
            <span className="size-2 rounded-full bg-brand-turquoise" />
            Fresh assets from independent creators
          </p>
          <h1
            id="explore-heading"
            className="mt-4 font-display text-4xl leading-[1.05] font-extrabold tracking-[-0.03em] text-brand-midnight sm:text-5xl lg:text-[56px]"
          >
            Explore digital products<span className="text-brand-teal">.</span>
          </h1>
          <p className="mt-3 max-w-xl text-base text-brand-steel sm:text-lg">
            Templates, UI kits, source code, graphics and e-books, ready to
            download and use in your next project.
          </p>

          <SearchField
            key={search}
            variant="page"
            initialQuery={search}
            keepParams={params}
            placeholder="Search products, sellers or tags"
            className="mt-6 max-w-2xl shadow-[0_14px_30px_-14px_rgb(16_37_53/0.25)]"
          />

          <p className="mt-4 flex flex-wrap items-center gap-2 text-sm text-brand-steel">
            <span>Popular:</span>
            {popularSearches.map((term) => (
              <Link
                key={term}
                href={exploreHref(params, { search: term })}
                className="rounded-full bg-white/80 px-3 py-1 font-medium text-brand-midnight ring-1 ring-brand-border transition-colors outline-none hover:bg-white hover:text-brand-teal focus-visible:ring-2 focus-visible:ring-brand-teal"
              >
                {term}
              </Link>
            ))}
          </p>
        </div>

        <ExploreHeroArt />
      </div>
    </section>
  )
}
