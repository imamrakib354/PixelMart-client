import Link from "next/link"

import type { ProductDetails } from "@/lib/types/productTypes"

/** Full description paragraphs and tag links. */
export function AboutProduct({ product }: { product: ProductDetails }) {
  return (
    <section
      aria-labelledby="about-heading"
      className="rounded-3xl border border-brand-border bg-white p-5 sm:p-7"
    >
      <h2
        id="about-heading"
        className="font-display text-2xl font-extrabold tracking-tight text-brand-midnight"
      >
        About this product
      </h2>
      <div className="mt-3 max-w-3xl space-y-3 text-[16px] leading-relaxed text-brand-midnight/85">
        {/* Keeps the line breaks the seller typed. */}
        <p className="whitespace-pre-line">{product.fullDescription}</p>
      </div>
      {product.tags.length > 0 && (
        <>
          <h3 className="mt-6 text-sm font-semibold tracking-wide text-brand-steel uppercase">
            Tags
          </h3>
          <ul className="mt-2.5 flex flex-wrap gap-2">
            {product.tags.map((tag) => (
              <li key={tag}>
                <Link
                  href={`/products?search=${encodeURIComponent(tag)}`}
                  className="inline-block rounded-full border border-brand-border bg-brand-porcelain px-3.5 py-1.5 text-sm font-medium text-brand-midnight transition-colors outline-none hover:border-brand-teal/50 hover:bg-brand-tint focus-visible:ring-2 focus-visible:ring-brand-teal"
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
