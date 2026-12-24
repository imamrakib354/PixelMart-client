import Image from "next/image"

import { AskForm } from "./ask-form"
import { HelpArtwork } from "./help-artwork"

/** Dark Help Center header: glowing waves, title, question box and the headphone artwork. */
export function HelpHero() {
  return (
    <section
      aria-labelledby="help-heading"
      className="relative isolate bg-section"
    >
      {/* The background stops before the answer card, so the card overlaps its edge. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 bottom-28 -z-10 overflow-hidden bg-[linear-gradient(180deg,#071826_0%,#0a2433_60%,#0b3a43_100%)]"
      >
        <div className="absolute -bottom-40 -left-40 size-[520px] rounded-full bg-brand-turquoise/20 blur-[110px]" />
        <div className="absolute -right-32 -bottom-32 size-[560px] rounded-full bg-brand-turquoise/25 blur-[120px]" />
        <Image
          src="/assets/help-waves.svg"
          alt=""
          width={1600}
          height={560}
          unoptimized
          loading="eager"
          className="absolute bottom-0 left-1/2 h-auto w-full min-w-[1100px] -translate-x-1/2"
        />
      </div>

      <AskForm artwork={<HelpArtwork />}>
        <h1
          id="help-heading"
          className="font-display text-[42px] leading-[1.05] font-extrabold tracking-[-0.03em] text-white sm:text-6xl xl:text-[68px]"
        >
          How can we{" "}
          <span className="whitespace-nowrap text-brand-turquoise">
            help you?
          </span>
        </h1>
        <p className="mt-4 text-lg text-white/85 sm:text-xl">
          Ask about buying, downloading or selling on PixelMart.
        </p>
      </AskForm>
    </section>
  )
}
