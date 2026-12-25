import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { PixelMosaic } from "./_components/pixel-mosaic"
import { PageHeader } from "../_components/page-header"
import {
  PixelAddProduct,
  PixelCard,
  PixelCheck,
  PixelDownload,
} from "@/components/icons/pixel-icons"
import { Container } from "@/components/shared/container"
import { MotionArrow, MotionLink } from "@/components/shared/motion-link"
import { Reveal } from "@/components/shared/reveal"

export const metadata: Metadata = {
  title: "About",
  description:
    "PixelMart is a marketplace where independent creators sell digital products that people download and use.",
}

const headingClass =
  "font-display text-3xl font-extrabold tracking-tight text-foreground lg:text-4xl"

const steps = [
  {
    Icon: PixelAddProduct,
    title: "A creator uploads",
    text: "They add the file, preview images, a description and their own price.",
  },
  {
    Icon: PixelCheck,
    title: "We review it",
    text: "An admin looks at every product. Only approved ones appear in the shop.",
  },
  {
    Icon: PixelCard,
    title: "You pay safely",
    text: "Pay on the Stripe or SSLCommerz page. We never see your card number.",
  },
  {
    Icon: PixelDownload,
    title: "You download",
    text: "The file appears in My Purchases, and you can download it again later.",
  },
]

const creatorFacts = [
  { value: "90%", text: "of every sale goes to the creator" },
  { value: "50 MB", text: "is the largest file you can upload" },
  { value: "5 types", text: "of files: ZIP, PDF, FIG, PSD and PPTX" },
]

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About PixelMart"
        intro="A marketplace for templates, UI kits, code, graphics and e-books, made and sold by independent creators."
      >
        <PixelMosaic />
      </PageHeader>

      <section aria-labelledby="mission-heading" className="py-12 lg:py-16">
        <Container className="grid gap-6 lg:grid-cols-2 lg:gap-16">
          <h2 id="mission-heading" className={headingClass}>
            Why we built it
          </h2>
          <div className="max-w-[68ch] space-y-5 text-lg text-muted-foreground">
            <p>
              Many projects start with the same work: a landing page, a set of
              icons, a dashboard, a slide deck. Somebody has already made a good
              one. PixelMart is where you find it, so you can spend your time on
              the part only you can do.
            </p>
            <p>
              For creators, it turns work that sits in a folder into something
              people can buy. They set the price, and buyers tell them what they
              think in reviews.
            </p>
          </div>
        </Container>
      </section>

      <section
        aria-labelledby="how-heading"
        className="bg-section py-12 lg:py-16"
      >
        <Container>
          <h2 id="how-heading" className={headingClass}>
            How PixelMart works
          </h2>
          <p className="mt-2 text-base text-muted-foreground">
            From a creator&apos;s computer to yours, in four steps.
          </p>
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:gap-6 xl:grid-cols-4">
            {steps.map(({ Icon, title, text }, index) => (
              <Reveal
                as="li"
                key={title}
                index={index}
                columns={4}
                className="rounded-2xl border border-border bg-card p-6"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-accent text-primary pixel-bright">
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-foreground">
                  {title}
                </h3>
                <p className="mt-2 text-base text-muted-foreground">{text}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="creators-heading" className="py-12 lg:py-16">
        <Container>
          <Reveal className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-accent-hover bg-accent p-6 sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-14 dark:bg-(image:--brand-hero-gradient)">
            <div>
              <h2 id="creators-heading" className={headingClass}>
                Made for creators
              </h2>
              <p className="mt-4 max-w-md text-lg text-muted-foreground">
                Apply once with your store name. After approval you upload your
                work, set your own prices and follow every sale in your
                dashboard.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-6">
                <MotionLink
                  href="/become-a-seller"
                  pressScale={0.98}
                  className="inline-flex h-12 items-center gap-2 rounded-lg bg-primary px-6 font-semibold text-primary-foreground transition-colors duration-150 outline-none hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  Become a seller
                  <MotionArrow>
                    <ArrowRightIcon className="size-4" />
                  </MotionArrow>
                </MotionLink>
                <Link
                  href="/products"
                  className="rounded-sm border-b-2 border-primary/30 font-semibold text-foreground outline-none hover:border-primary focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Explore products
                </Link>
              </div>
            </div>
            <dl className="divide-y divide-primary/20">
              {creatorFacts.map(({ value, text }) => (
                <div
                  key={value}
                  className="flex items-baseline gap-5 py-4 first:pt-0 last:pb-0"
                >
                  <dt className="w-32 shrink-0 font-display text-3xl font-extrabold tracking-tight text-primary lg:text-4xl">
                    {value}
                  </dt>
                  <dd className="text-lg text-foreground">{text}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
