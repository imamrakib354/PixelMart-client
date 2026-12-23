import Link from "next/link"
import {
  ArrowRightIcon,
  FileCheckIcon,
  UploadIcon,
  WalletIcon,
} from "lucide-react"

import { Container } from "@/components/shared/container"
import { MotionArrow, MotionLink } from "@/components/shared/motion-link"
import { Reveal } from "@/components/shared/reveal"

const steps = [
  {
    Icon: UploadIcon,
    title: "Apply",
    text: "Tell us about your store. An admin reviews it.",
  },
  {
    Icon: FileCheckIcon,
    title: "Publish",
    text: "Upload ZIP, PDF, FIG, PSD or PPTX up to 50 MB.",
  },
  {
    Icon: WalletIcon,
    title: "Earn",
    text: "Follow sales and earnings in your dashboard.",
  },
]

/** Homepage call to become a seller, with the three steps. */
export function SellerCtaSection() {
  return (
    <section
      aria-labelledby="seller-cta-heading"
      className="pt-4 pb-16 lg:pb-20"
    >
      <Container>
        <Reveal className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-brand-tint-hover bg-brand-tint p-6 sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:p-14">
          <div>
            <h2
              id="seller-cta-heading"
              className="max-w-xl font-display text-3xl font-extrabold tracking-tight text-brand-midnight lg:text-4xl"
            >
              Made something useful? Sell it on PixelMart.
            </h2>
            <p className="mt-4 max-w-md text-lg text-brand-steel">
              Apply once, upload your files and set your own price. You keep 90%
              of every sale.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-6">
              <MotionLink
                href="/become-a-seller"
                pressScale={0.98}
                className="inline-flex h-12 items-center gap-2 rounded-lg bg-brand-teal px-6 font-semibold text-white transition-colors duration-150 outline-none hover:bg-brand-teal-hover focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
              >
                Become a seller
                <MotionArrow>
                  <ArrowRightIcon className="size-4" />
                </MotionArrow>
              </MotionLink>
              <Link
                href="/products"
                className="rounded-sm border-b-2 border-brand-teal/30 font-semibold text-brand-midnight outline-none hover:border-brand-teal focus-visible:ring-2 focus-visible:ring-brand-teal"
              >
                Browse what others sell
              </Link>
            </div>
          </div>

          <ol className="space-y-3">
            {steps.map(({ Icon, title, text }) => (
              <li
                key={title}
                className="flex items-center gap-4 rounded-2xl bg-white p-4"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-tint text-brand-teal">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <span>
                  <span className="block font-bold text-brand-midnight">
                    {title}
                  </span>
                  <span className="block text-sm text-brand-steel">{text}</span>
                </span>
              </li>
            ))}
          </ol>
        </Reveal>
      </Container>
    </section>
  )
}
