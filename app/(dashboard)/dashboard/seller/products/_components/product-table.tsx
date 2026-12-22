import { InfoIcon, StarIcon } from "lucide-react"

import { ProductActions } from "./product-actions"
import { RejectionReasonButton } from "./rejection-reason-button"
import { ProductThumb } from "../../../_components/product-thumb"
import {
  cardClass,
  tdClass,
  thClass,
} from "../../../_components/dashboard-styles"
import { statusLabels, statusTones } from "../../../_lib/product-status"
import { StatusPill } from "../../../_components/status-pill"
import { TablePagination } from "../../../_components/table-pagination"
import { formatBdt, formatDate } from "@/lib/format"
import type { Pagination } from "@/lib/types/orderTypes"
import type { SellerProduct } from "@/lib/types/productTypes"
import { cn } from "@/lib/utils"

function PriceCell({ product }: { product: SellerProduct }) {
  return (
    <div className="whitespace-nowrap">
      <span className="font-bold">
        {formatBdt(product.discountPricePaisa ?? product.pricePaisa)}
      </span>
      {product.discountPricePaisa !== null && (
        <s className="block text-sm text-brand-steel">
          {formatBdt(product.pricePaisa)}
        </s>
      )}
    </div>
  )
}

function RatingCell({ product }: { product: SellerProduct }) {
  if (product.totalReviews === 0) {
    return (
      <span className="whitespace-nowrap text-brand-steel">No reviews</span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
      <StarIcon
        aria-hidden="true"
        className="size-4 fill-brand-rating text-brand-rating"
      />
      <span className="font-semibold">{product.averageRating.toFixed(1)}</span>
      <span className="text-brand-steel">({product.totalReviews})</span>
    </span>
  )
}

/** The seller's products table with status, sales, rating and the row menu. */
export function ProductTable({
  products,
  pagination,
  hasProducts,
}: {
  products: SellerProduct[]
  pagination: Pagination
  /** The seller has at least one product, whatever the filters. */
  hasProducts: boolean
}) {
  return (
    <section
      aria-label="Your products"
      className={cn(cardClass, "flex flex-col overflow-hidden")}
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[960px] border-collapse">
          <thead className="border-b border-brand-border bg-brand-porcelain/60">
            <tr>
              <th scope="col" className={thClass}>
                Product name
              </th>
              <th scope="col" className={thClass}>
                Category
              </th>
              <th scope="col" className={thClass}>
                Price
              </th>
              <th scope="col" className={cn(thClass, "text-right")}>
                Sales
              </th>
              <th scope="col" className={thClass}>
                Rating
              </th>
              <th scope="col" className={thClass}>
                Status
              </th>
              <th scope="col" className={thClass}>
                Created date
              </th>
              <th scope="col" className={cn(thClass, "text-right")}>
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border">
            {products.length === 0 && (
              <tr>
                <td
                  colSpan={8}
                  className="px-4 py-12 text-center text-brand-steel"
                >
                  {hasProducts
                    ? "No products match these filters."
                    : "You have not added a product yet."}
                </td>
              </tr>
            )}
            {products.map((product) => (
              <tr
                key={product.id}
                className={cn(
                  "transition-colors hover:bg-brand-porcelain/60",
                  product.status === "rejected" && "bg-red-50/40",
                  product.status === "archived" && "bg-brand-porcelain/40"
                )}
              >
                <td className={cn(tdClass, "min-w-[230px]")}>
                  <div className="flex items-center gap-4">
                    <ProductThumb
                      src={product.thumbnailUrl}
                      className={cn(
                        "h-[54px] w-[72px]",
                        product.status === "archived" && "grayscale"
                      )}
                    />
                    <div className="min-w-0">
                      <p className="font-bold">{product.name}</p>
                      <p className="mt-0.5 inline-flex rounded-md bg-brand-porcelain px-2 py-0.5 text-xs font-bold tracking-wide text-brand-steel">
                        {product.fileType.toUpperCase()}
                      </p>
                    </div>
                  </div>
                </td>
                <td className={cn(tdClass, "whitespace-nowrap")}>
                  {product.categoryName}
                </td>
                <td className={tdClass}>
                  <PriceCell product={product} />
                </td>
                <td
                  className={cn(
                    tdClass,
                    "text-right font-semibold tabular-nums"
                  )}
                >
                  {product.totalSales}
                </td>
                <td className={tdClass}>
                  <RatingCell product={product} />
                </td>
                <td className={tdClass}>
                  <div className="flex flex-col items-start gap-1.5">
                    <StatusPill tone={statusTones[product.status]}>
                      {statusLabels[product.status]}
                    </StatusPill>
                    {product.status === "rejected" && (
                      <RejectionReasonButton product={product} />
                    )}
                    {product.status === "pending" && (
                      <span className="text-sm text-brand-steel">
                        Awaiting review
                      </span>
                    )}
                  </div>
                </td>
                <td className={cn(tdClass, "whitespace-nowrap")}>
                  {formatDate(product.createdAt)}
                </td>
                <td className={cn(tdClass, "text-right")}>
                  <ProductActions product={product} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-start gap-3 border-t border-brand-border bg-brand-tint/50 px-4 py-3 text-[15px] text-brand-midnight">
        <InfoIcon
          aria-hidden="true"
          className="mt-0.5 size-5 shrink-0 text-brand-teal"
        />
        <p>
          Changing the price, description, images or file of an approved product
          sends it back to <strong>Pending</strong> until an admin approves it
          again.
        </p>
      </div>

      <TablePagination pagination={pagination} label="products" />
    </section>
  )
}
