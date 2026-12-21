"use client"

import Image from "next/image"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

import { formatBdt } from "@/lib/format"
import { cardClass, tdClass, thClass } from "../../_components/admin-styles"
import { StatusPill } from "../../_components/status-pill"
import { statusLabels, statusTones } from "../_lib/product-status"
import type { SampleProduct } from "../_lib/sample-products"

const buttonClass =
  "inline-flex size-10 items-center justify-center rounded-lg border border-brand-border bg-white text-brand-midnight"

/** Products table (sample rows). Clicking a row shows that product in the review card. */
export function ProductTable({
  products,
  selectedId,
  onSelect,
}: {
  products: SampleProduct[]
  selectedId: string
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
                        src={`/demo/products/${product.image}.svg`}
                        alt=""
                        fill
                        sizes="60px"
                        unoptimized
                        className="object-cover"
                      />
                    </span>
                    <span>
                      <span className="block font-bold">{product.name}</span>
                      <span className="block text-brand-steel">
                        {product.seller}
                      </span>
                    </span>
                  </button>
                </td>
                <td className={`${tdClass} font-semibold whitespace-nowrap`}>
                  {formatBdt(product.pricePaisa)}
                </td>
                <td className={tdClass}>
                  <StatusPill tone={statusTones[product.status]}>
                    {statusLabels[product.status]}
                  </StatusPill>
                </td>
                <td className={`${tdClass} whitespace-nowrap`}>
                  {product.submitted}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-brand-border px-4 py-4">
        <p className="text-[15px] text-brand-steel">1–5 of 238 products</p>
        <nav aria-label="Pagination" className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous page"
            className={buttonClass}
          >
            <ChevronLeftIcon aria-hidden="true" className="size-5" />
          </button>
          <span
            aria-current="page"
            className="inline-flex size-10 items-center justify-center rounded-lg bg-brand-teal font-semibold text-white"
          >
            1
          </span>
          <button type="button" aria-label="Next page" className={buttonClass}>
            <ChevronRightIcon aria-hidden="true" className="size-5" />
          </button>
        </nav>
      </div>
    </section>
  )
}
