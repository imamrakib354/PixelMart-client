import { DonutChart } from "../../../_components/overview/donut-chart"
import {
  headingClass,
  mutedClass,
  panelClass,
} from "../../../_components/overview/overview-styles"
import type { AdminDashboard } from "@/lib/types/dashboardTypes"
import { cn } from "@/lib/utils"

/** Each category keeps its own colour, however many products it has. */
const colors: Record<string, string> = {
  "website-templates": "var(--series-1)",
  "ui-kits": "var(--series-2)",
  "source-code": "var(--series-3)",
  graphics: "var(--series-4)",
  illustrations: "var(--series-5)",
  "e-books": "var(--series-6)",
  "presentation-templates": "var(--series-7)",
  "fonts-icons": "var(--series-8)",
}

/** Every product by category. A slice opens that category in Product Management. */
export function CategoryDonut({
  categories,
}: Pick<AdminDashboard, "categories">) {
  return (
    <section
      aria-labelledby="categories-heading"
      className={cn(panelClass, "h-full p-5 sm:p-6")}
    >
      <h2 id="categories-heading" className={headingClass}>
        Product categories
      </h2>
      <p className={cn("mt-1 text-[15px]", mutedClass)}>
        Where the catalogue is strong, and where it is thin
      </p>
      {categories.length === 0 ? (
        <p className={cn("py-16 text-center", mutedClass)}>
          There are no products yet.
        </p>
      ) : (
        <DonutChart
          totalLabel="products"
          className="mt-4 flex flex-col items-center gap-5 sm:flex-row"
          slices={categories.map((category) => ({
            label: category.name,
            value: category.count,
            color: colors[category.slug] ?? "var(--series-other)",
            href: `/dashboard/admin/products${category.slug ? `?category=${category.slug}` : ""}`,
          }))}
        />
      )}
    </section>
  )
}
