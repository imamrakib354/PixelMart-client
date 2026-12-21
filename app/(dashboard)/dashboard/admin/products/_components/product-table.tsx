import Image from "next/image"

import { TablePagination } from "../../../_components/table-pagination"
import {
  cardClass,
  tdClass,
  thClass,
} from "../../../_components/dashboard-styles"
import { StatusPill } from "../../../_components/status-pill"
import { statusLabels, statusTones } from "../../../_lib/product-status"
import { formatBdt, formatDate } from "@/lib/format"
import type { AdminProduct, Pagination } from "@/lib/types/adminTypes"

/** Products table. Clicking a row shows that product in the review card. */
export function ProductTable({
  products,
  pagination,
  selectedId,
  onSelect,
}: {
  products: AdminProduct[]
  pagination: Pagination
  selectedId: string | null
  onSelect: (id: string) => void
}) {
  return (
    <section
      aria-label="Products"
      className={`${cardClass} flex flex-col overflow-hidden`}
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[620px] border-collapse">
          <thead className="border-b border-brand-border bg-brand-porcelain/60">
            <tr>
              <th scope="col" className={thClass}>
                Product
              </th>
              <th scope="col" className={thClass}>
                Price
              </th>
              <th scope="col" className={thClass}>
                Status
              </th>
              <th scope="col" className={thClass}>
                Submitted
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border">
            {products.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className={`${tdClass} py-10 text-center text-brand-steel`}
                >
                  No products match these filters.
                </td>
              </tr>
            )}
            {products.map((product) => (
              <tr
                key={product.id}
                onClick={() => onSelect(product.id)}
                className={`cursor-pointer ${
                  product.id === selectedId
                    ? "bg-brand-tint/60"
                    : "hover:bg-brand-porcelain/60"
                }`}
              >
                <td className={tdClass}>
                  <button
                    type="button"
                    aria-pressed={product.id === selectedId}
                    onClick={() => onSelect(product.id)}
                    className="flex items-center gap-4 text-left"
                  >
                    <span className="relative size-[60px] shrink-0 overflow-hidden rounded-lg bg-brand-tint">
                      <Image
                        src={product.thumbnailUrl}
                        alt=""
                        fill
                        sizes="60px"
                        unoptimized
                        className="object-cover"
                      />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-bold">{product.name}</span>
                      <span className="block text-brand-steel">
                        {product.sellerName}
                      </span>
                    </span>
                  </button>
                </td>
                <td className={`${tdClass} font-semibold whitespace-nowrap`}>
                  {formatBdt(product.discountPricePaisa ?? product.pricePaisa)}
                </td>
                <td className={tdClass}>
                  <StatusPill tone={statusTones[product.status]}>
                    {statusLabels[product.status]}
                  </StatusPill>
                </td>
                <td className={`${tdClass} whitespace-nowrap`}>
                  {formatDate(product.createdAt)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <TablePagination pagination={pagination} label="products" />
    </section>
  )
}
