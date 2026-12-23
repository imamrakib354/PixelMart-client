import Image from "next/image"
import Link from "next/link"
import { ArrowUpRightIcon } from "lucide-react"

import { LatestReleaseCard } from "./latest-release-card"
import { SectionHeader } from "./section-header"
import { Container } from "@/components/shared/container"
import { Reveal } from "@/components/shared/reveal"
import { formatBdt, formatDate, formatTime } from "@/lib/format"
import { skipImageOptimizer } from "@/lib/image"
import type { PublicProduct } from "@/lib/types/productTypes"
import { getHome } from "../_lib/home"

const DAY = 86_400_000

/** "Today", "Yesterday" or the date, in Bangladesh time. */
function dayLabel(iso: string) {
  const day = formatDate(iso)
  const daysAgo = (days: number) =>
    formatDate(new Date(Date.now() - days * DAY).toISOString())
  if (day === daysAgo(0)) return "Today"
  if (day === daysAgo(1)) return "Yesterday"
  return day
}

/** One line of the log. Only the arrow button opens the product. */
function LogRow({ product }: { product: PublicProduct }) {
  const price = product.discountPricePaisa ?? product.pricePaisa

  return (
    <>
      {/* The commit dot on the rail. */}
      <span
        aria-hidden="true"
        className="absolute top-1/2 -left-7 size-3.5 -translate-y-1/2 rounded-full border-[3px] border-brand-teal bg-white"
      />
      <div className="group flex h-full w-full items-center gap-3 rounded-2xl border border-brand-border bg-white p-3 transition-[border-color,box-shadow,translate] duration-200 focus-within:border-brand-teal hover:border-brand-teal hover:shadow-[0_18px_30px_-24px_rgb(16_37_53/0.5)] motion-safe:hover:translate-x-1 sm:gap-4 sm:px-4">
        <time
          dateTime={product.createdAt}
          className="hidden w-12 shrink-0 font-mono text-xs font-bold text-brand-steel sm:block"
        >
          {formatTime(product.createdAt)}
        </time>
        <span className="relative block size-14 shrink-0 overflow-hidden rounded-xl bg-brand-tint sm:h-16 sm:w-24">
          <Image
            src={product.thumbnailUrl}
            alt=""
            fill
            sizes="96px"
            unoptimized={skipImageOptimizer(product.thumbnailUrl)}
            className="object-cover"
          />
        </span>
        <span className="min-w-0 flex-1">
          <span className="line-clamp-2 font-semibold text-brand-midnight sm:line-clamp-1">
            {product.name}
          </span>
          <span className="block truncate text-sm text-brand-steel">
            <span className="mr-1.5 hidden rounded bg-emerald-50 px-1.5 font-mono text-xs font-bold text-emerald-700 sm:inline">
              + added
            </span>
            by {product.seller.name}
            <span className="hidden md:inline">
              {" "}
              in {product.category.name}
            </span>
          </span>
        </span>
        <span className="hidden w-14 shrink-0 rounded-md bg-brand-tint py-1 text-center font-mono text-xs font-bold text-brand-teal md:block">
          .{product.fileType}
        </span>
        {/* On phones the button sits under the price, to leave the name room. */}
        <div className="flex shrink-0 flex-col items-end gap-2 sm:flex-row sm:items-center sm:gap-4">
          <span className="shrink-0 text-right tabular-nums sm:w-24">
            <span className="block font-display text-lg font-extrabold text-brand-midnight">
              {formatBdt(price)}
            </span>
            {price < product.pricePaisa && (
              <s className="block text-xs text-brand-steel">
                {formatBdt(product.pricePaisa)}
              </s>
            )}
          </span>
          <Link
            href={`/products/${product.id}`}
            aria-label={`View details: ${product.name}`}
            className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-brand-border text-brand-teal transition-colors duration-200 outline-none group-hover:border-brand-teal group-hover:bg-brand-teal group-hover:text-white hover:bg-brand-teal-hover! focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
          >
            <ArrowUpRightIcon aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </>
  )
}

/** Homepage "Recently added": a release log of the five newest products. */
export async function RecentlyAddedSection() {
  const { recent } = await getHome()
  const [latest, ...earlier] = recent
  if (!latest) return null

  // Products published on the same day sit under one heading.
  const days = new Map<string, PublicProduct[]>()
  for (const product of earlier) {
    const label = dayLabel(product.createdAt)
    days.set(label, [...(days.get(label) ?? []), product])
  }

  return (
    <section
      aria-labelledby="recently-added-heading"
      className="bg-white py-12 lg:py-16"
    >
      <Container>
        <SectionHeader
          id="recently-added-heading"
          title="Recently added"
          subtitle="A running log of what creators have just published."
          action={{ label: "See everything new", href: "/products" }}
        />
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
          <Reveal className="h-full">
            <LatestReleaseCard product={latest} />
          </Reveal>

          <div className="relative flex flex-col gap-4 rounded-3xl bg-brand-porcelain py-4 pr-3 pl-10 sm:pr-5 sm:pl-12">
            {/* The log's rail. */}
            <span
              aria-hidden="true"
              className="absolute top-6 bottom-6 left-[1.2rem] w-0.5 bg-brand-tint-hover sm:left-[1.7rem]"
            />
            {[...days].map(([label, products]) => (
              <div
                key={label}
                className="flex flex-col gap-3"
                style={{ flexGrow: products.length }}
              >
                <h3 className="relative font-mono text-xs font-bold text-brand-steel">
                  <span
                    aria-hidden="true"
                    className="absolute top-0.5 -left-[1.7rem] size-3 rotate-45 rounded-[3px] bg-brand-midnight"
                  />
                  {label}
                </h3>
                <ul className="flex flex-1 flex-col gap-3">
                  {products.map((product, index) => (
                    <Reveal
                      as="li"
                      key={product.id}
                      index={index}
                      columns={5}
                      className="relative flex-1"
                    >
                      <LogRow product={product} />
                    </Reveal>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
