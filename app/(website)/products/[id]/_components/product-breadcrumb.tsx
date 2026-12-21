import Link from "next/link"
import { ChevronRightIcon } from "lucide-react"

import { ShareButton } from "./share-button"

/** Explore Products › Category › Product, with the Share button on the right. */
export function ProductBreadcrumb({
  name,
  category,
}: {
  name: string
  category: { name: string; slug: string }
}) {
  const linkClass =
    "rounded-sm font-medium text-brand-teal outline-none hover:text-brand-teal-hover hover:underline focus-visible:ring-2 focus-visible:ring-brand-teal"

  return (
    <div className="flex items-center justify-between gap-4">
      <nav aria-label="Breadcrumb" className="min-w-0 flex-1">
        <ol className="flex min-w-0 items-center gap-1.5 text-[15px]">
          <li className="shrink-0">
            <Link href="/products" className={linkClass}>
              Explore Products
            </Link>
          </li>
          <ChevronRightIcon
            aria-hidden="true"
            className="size-4 shrink-0 text-brand-steel"
          />
          <li className="min-w-0 truncate">
            <Link
              href={`/products?category=${category.slug}`}
              className={linkClass}
            >
              {category.name}
            </Link>
          </li>
          <ChevronRightIcon
            aria-hidden="true"
            className="hidden size-4 shrink-0 text-brand-steel sm:block"
          />
          <li
            aria-current="page"
            className="hidden truncate text-brand-midnight sm:block"
          >
            {name}
          </li>
        </ol>
      </nav>
      <ShareButton title={name} />
    </div>
  )
}
