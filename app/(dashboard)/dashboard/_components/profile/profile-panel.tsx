import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { ProductThumbnail } from "@/components/product/product-thumbnail"

/** Section with a light teal background, a title and an optional link on the right. */
export function ProfilePanel({
  title,
  link,
  children,
}: {
  title: string
  link?: { label: string; href: string }
  children: React.ReactNode
}) {
  return (
    <section className="rounded-2xl border border-accent-hover bg-accent/60 p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <h2 className="font-display text-xl font-extrabold text-foreground">
          {title}
        </h2>
        {link && (
          <Link
            href={link.href}
            className="inline-flex items-center gap-1.5 rounded font-semibold text-accent-foreground underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
          >
            {link.label}
            <ArrowRightIcon aria-hidden="true" className="size-4" />
          </Link>
        )}
      </div>
      {children}
    </section>
  )
}

export type PanelProduct = {
  id: string
  name: string
  thumbnailUrl: string
  /** Small line under the name, e.g. "Bought 22 Dec 2026". */
  note: string
}

/** Product cards inside a panel, or a short text when there are none. */
export function PanelProducts({
  products,
  emptyText,
}: {
  products: PanelProduct[]
  emptyText: string
}) {
  if (products.length === 0)
    return <p className="py-6 text-center text-muted-foreground">{emptyText}</p>

  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
      {products.map((product) => (
        <li
          key={product.id}
          className="rounded-2xl border border-border bg-card p-2 pb-3"
        >
          <ProductThumbnail
            image={{ url: product.thumbnailUrl }}
            alt=""
            sizes="(min-width: 768px) 240px, 45vw"
            className="relative aspect-[16/10] rounded-xl"
          />
          <div className="px-1.5 pt-2.5">
            <p className="line-clamp-2 leading-snug font-bold text-foreground">
              {product.name}
            </p>
            <p className="mt-0.5 text-sm text-muted-foreground">{product.note}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
