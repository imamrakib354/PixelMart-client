import Image from "next/image"
import { CheckIcon, DownloadIcon, LockIcon } from "lucide-react"

import { SectionHeader } from "./section-header"
import { Container } from "@/components/shared/container"
import { Reveal } from "@/components/shared/reveal"
import { formatBdt } from "@/lib/format"
import { skipImageOptimizer } from "@/lib/image"
import type { PublicProduct } from "@/lib/types/productTypes"
import { getHome } from "../_lib/home"

const rowClass =
  "flex items-center gap-3 rounded-xl border border-brand-border bg-white p-2.5"
const chipClass =
  "flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-tint font-mono text-[11px] font-bold text-brand-teal"

const priceOf = (product: PublicProduct) =>
  formatBdt(product.discountPricePaisa ?? product.pricePaisa)

/** The small pictures below only illustrate the text, so screen readers skip them. */
function Example({ children }: { children: React.ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className="flex min-h-40 flex-col justify-center gap-2.5 rounded-2xl bg-brand-porcelain p-3.5"
    >
      {children}
    </div>
  )
}

/** Homepage "Why choose PixelMart": four promises, each shown with a small example. */
export async function WhySection() {
  // The two best rated products are the examples.
  const { featured } = await getHome()
  const [first, second = first] = featured
  if (!first) return null

  const price = first.discountPricePaisa ?? first.pricePaisa
  const cards = [
    {
      title: "Secure purchases",
      text: "Pay with Stripe or SSLCommerz. We check each payment with the gateway before anything unlocks.",
      example: (
        <>
          <div className={rowClass}>
            <span className={chipClass}>
              <LockIcon className="size-4" />
            </span>
            <span className="text-sm font-bold text-brand-midnight">
              {priceOf(first)}
            </span>
            <span className="ml-auto flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
              <CheckIcon className="size-3.5" /> Verified
            </span>
          </div>
          <p className="flex items-center gap-2 text-xs font-bold text-brand-teal">
            Paid <span className="h-px flex-1 bg-brand-teal/30" /> Checked
            <span className="h-px flex-1 bg-brand-teal/30" /> Unlocked
          </p>
        </>
      ),
    },
    {
      title: "Instant downloads",
      text: "Your files are ready in My Purchases as soon as the payment is confirmed. Download them again any time.",
      example: [first, second].map((product, index) => (
        <div key={index} className={rowClass}>
          <span className={chipClass}>.{product.fileType}</span>
          <span className="min-w-0 flex-1 truncate text-sm font-bold text-brand-midnight">
            {product.name}
          </span>
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-teal text-white">
            <DownloadIcon className="size-4" />
          </span>
        </div>
      )),
    },
    {
      title: "Know what you're buying",
      text: "Preview images, file format, size and buyer reviews are on every product page, before you pay.",
      example: (
        <div className="flex items-center gap-3.5">
          <span className="relative block h-32 w-24 shrink-0 overflow-hidden rounded-xl bg-brand-tint">
            <Image
              src={second.thumbnailUrl}
              alt=""
              fill
              sizes="96px"
              unoptimized={skipImageOptimizer(second.thumbnailUrl)}
              className="object-cover"
            />
          </span>
          <ul className="space-y-2 text-xs font-semibold text-brand-midnight">
            {["Preview images", "File format", "File size", "Reviews"].map(
              (item) => (
                <li key={item} className="flex items-center gap-1.5">
                  <CheckIcon className="size-4 text-brand-teal" /> {item}
                </li>
              )
            )}
          </ul>
        </div>
      ),
    },
    {
      title: "Tools for creators",
      text: "Publish products, follow your sales and see exactly what you earn after the 10% platform fee.",
      example: (
        <>
          <p className="flex items-baseline justify-between text-sm text-brand-steel">
            Sale price
            <span className="font-display text-xl font-extrabold text-brand-midnight">
              {formatBdt(price)}
            </span>
          </p>
          <p className="flex gap-1 text-xs font-bold">
            <span className="flex-[9] truncate rounded-l-lg bg-brand-teal px-2 py-1.5 text-white">
              You keep {formatBdt(price - Math.round(price * 0.1))}
            </span>
            <span className="flex-[1.6] rounded-r-lg bg-brand-border py-1.5 text-center text-brand-midnight">
              10%
            </span>
          </p>
          <div className="flex h-12 items-end gap-1.5">
            {[28, 44, 36, 58, 50, 72, 64, 90].map((height, index) => (
              <span
                key={index}
                style={{ height: `${height}%` }}
                className="flex-1 rounded-t bg-brand-teal/30 last:bg-brand-teal"
              />
            ))}
          </div>
        </>
      ),
    },
  ]

  return (
    <section aria-labelledby="why-heading" className="py-12 lg:py-16">
      <Container>
        <SectionHeader
          id="why-heading"
          title="Why choose PixelMart?"
          subtitle="Every promise here is something you can see in the product."
        />
        <ul className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
          {cards.map((card, index) => (
            <Reveal
              as="li"
              key={card.title}
              index={index}
              columns={2}
              className="grid grid-cols-1 items-center gap-5 rounded-3xl border border-brand-border bg-white p-5 sm:grid-cols-[1fr_minmax(0,18rem)] sm:p-7"
            >
              <div>
                <h3 className="font-display text-xl font-extrabold tracking-tight text-brand-midnight">
                  {card.title}
                </h3>
                <p className="mt-2 text-brand-steel">{card.text}</p>
              </div>
              <Example>{card.example}</Example>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}
