import Link from "next/link"

import { allCategoriesIcon, categoryIcons, exploreHref } from "../_lib/explore"
import type { Category } from "@/lib/types/productTypes"
import { cn } from "@/lib/utils"

/** Scrollable category pills from MongoDB; the selected one is filled. Other filters are kept. */
export function CategoryChips({
  categories,
  selected,
  params,
}: {
  categories: Category[]
  /** Current `category` slug ("" = all). */
  selected: string
  params: string
}) {
  const chips = [
    { name: "All", slug: "", Icon: allCategoriesIcon },
    ...categories.map((category) => ({
      name: category.name,
      slug: category.slug,
      Icon: categoryIcons[category.slug] ?? allCategoriesIcon,
    })),
  ]

  return (
    <nav aria-label="Product categories" className="-mx-4 sm:-mx-6 lg:mx-0">
      <ul className="flex [scrollbar-width:none] gap-2.5 overflow-x-auto px-4 pb-1 max-xl:[mask-image:linear-gradient(to_right,#000_90%,transparent)] sm:px-6 lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden">
        {chips.map(({ name, slug, Icon }) => {
          const active = slug === selected
          return (
            <li key={name} className="shrink-0">
              <Link
                href={exploreHref(params, { category: slug || null })}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex h-11 items-center gap-2 rounded-full border px-4 text-[15px] font-semibold whitespace-nowrap transition-colors outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2",
                  active
                    ? "border-brand-teal bg-brand-teal text-white shadow-[0_8px_18px_-8px_rgb(0_124_121/0.7)]"
                    : "border-brand-border bg-white text-brand-midnight hover:border-brand-teal/50 hover:bg-brand-tint"
                )}
              >
                <Icon aria-hidden="true" className="size-[18px]" />
                {name}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
