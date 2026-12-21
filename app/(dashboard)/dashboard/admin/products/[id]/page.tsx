import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeftIcon } from "lucide-react"

import { DashboardPageTitle } from "../../../_components/dashboard-page-title"
import { cardClass } from "../../../_components/dashboard-styles"
import { StatusPill } from "../../../_components/status-pill"
import { statusLabels, statusTones } from "../../../_lib/product-status"
import { getAdminProduct } from "@/lib/actions/admin"
import { formatBdt, formatDate, formatFileSize } from "@/lib/format"

export const metadata: Metadata = { title: "Product details" }

const backLink = (
  <Link
    href="/dashboard/admin/products"
    className="inline-flex items-center gap-2 font-semibold text-brand-teal hover:text-brand-teal-hover"
  >
    <ArrowLeftIcon aria-hidden="true" className="size-4" />
    Back to Product Management
  </Link>
)

/** Everything about one product for the admin: images, descriptions, pricing, file and decision. */
export default async function AdminProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const result = await getAdminProduct(id)

  if (result.error !== undefined) {
    return (
      <div className="space-y-5">
        {backLink}
        <p className={`${cardClass} p-6 text-red-600`}>{result.error}</p>
      </div>
    )
  }

  const { product } = result
  const images = [...new Set([product.thumbnailUrl, ...product.previewImages])]
  const reason =
    product.status === "rejected"
      ? {
          title: "Rejection reason",
          text: product.rejectionReason,
          box: "bg-red-50",
        }
      : product.status === "archived"
        ? {
            title: "Archive reason",
            text: product.archiveReason,
            box: "bg-slate-100",
          }
        : null

  const details = [
    ["Seller", product.sellerName],
    ["Category", product.categoryName],
    ["Regular price", formatBdt(product.pricePaisa)],
    [
      "Discount price",
      product.discountPricePaisa === null
        ? "No discount"
        : formatBdt(product.discountPricePaisa),
    ],
    [
      "File",
      `${product.fileName} (${product.fileType.toUpperCase()}, ${formatFileSize(product.fileSize)})`,
    ],
    ["Submitted", formatDate(product.createdAt)],
    ["Last updated", formatDate(product.updatedAt)],
    ["Sales", String(product.totalSales)],
  ]

  return (
    <div className="space-y-5">
      {backLink}
      <div className="flex flex-wrap items-center gap-3">
        <DashboardPageTitle>{product.name}</DashboardPageTitle>
        <StatusPill tone={statusTones[product.status]}>
          {statusLabels[product.status]}
        </StatusPill>
      </div>

      <div className="grid items-start gap-5 xl:grid-cols-[1fr_400px]">
        <section className={`${cardClass} space-y-6 p-5 sm:p-6`}>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {images.map((url, index) => (
              <a
                key={url}
                href={url}
                target="_blank"
                rel="noreferrer"
                className={`relative block aspect-[16/10] overflow-hidden rounded-xl bg-brand-tint ${
                  index === 0 ? "col-span-2 sm:col-span-3" : ""
                }`}
              >
                <Image
                  src={url}
                  alt={`${product.name} image ${index + 1}`}
                  fill
                  sizes={index === 0 ? "800px" : "260px"}
                  unoptimized
                  className="object-cover"
                />
              </a>
            ))}
          </div>

          <div>
            <h2 className="font-display text-xl font-extrabold text-brand-midnight">
              Short description
            </h2>
            <p className="mt-2 text-base text-brand-steel">
              {product.shortDescription}
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-extrabold text-brand-midnight">
              Full description
            </h2>
            <p className="mt-2 text-base whitespace-pre-line text-brand-steel">
              {product.fullDescription}
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-extrabold text-brand-midnight">
              Tags
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full bg-brand-tint px-3 py-1 text-sm font-semibold text-brand-midnight"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <aside className={`${cardClass} space-y-5 p-5 sm:p-6`}>
          {reason && (
            <div className={`rounded-lg px-4 py-3 ${reason.box}`}>
              <p className="font-bold text-brand-midnight">{reason.title}</p>
              <p className="mt-1 text-[15px] break-words text-brand-steel">
                {reason.text ?? "No reason recorded."}
              </p>
            </div>
          )}
          <dl className="divide-y divide-brand-border">
            {details.map(([label, value]) => (
              <div
                key={label}
                className="flex justify-between gap-4 py-3 text-[15px]"
              >
                <dt className="text-brand-steel">{label}</dt>
                <dd className="text-right font-semibold break-all text-brand-midnight">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </div>
  )
}
