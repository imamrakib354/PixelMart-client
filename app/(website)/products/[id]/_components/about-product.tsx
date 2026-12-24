import Link from "next/link"

import type { ProductDetails } from "@/lib/types/productTypes"

/** Full description paragraphs and tag links. */
export function AboutProduct({ product }: { product: ProductDetails }) {
  return (
    <section
      aria-labelledby="about-heading"
      className="rounded-3xl border border-border bg-card p-5 sm:p-7"
    >
      <h2
        id="about-heading"
        className="font-display text-2xl font-extrabold tracking-tight text-foreground"
      >
        About this product
      </h2>
      <div className="mt-3 max-w-3xl space-y-3 text-[16px] leading-relaxed text-foreground/85">
        {/* Keeps the line breaks the seller typed. */}
        <p className="whitespace-pre-line">{product.fullDescription}</p>
      </div>
      {product.tags.length > 0 && (
        <>
          <h3 className="mt-6 text-sm font-semibold tracking-wide text-muted-foreground uppercase">
            Tags
          </h3>
          <ul className="mt-2.5 flex flex-wrap gap-2">
            {product.tags.map((tag) => (
              <li key={tag}>
                <Link
                  href={`/products?search=${encodeURIComponent(tag)}`}
                  className="inline-block rounded-full border border-border bg-surface px-3.5 py-1.5 text-sm font-medium text-foreground transition-colors outline-none hover:border-primary/50 hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {tag}
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}
