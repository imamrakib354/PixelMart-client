import {
  CalendarClockIcon,
  CalendarPlusIcon,
  FileIcon,
  HardDriveIcon,
  MonitorIcon,
} from "lucide-react"

import { opensWith } from "../_lib/product-details"
import { formatDate, formatFileSize } from "@/lib/format"
import type { ProductDetails } from "@/lib/types/productTypes"

/** File type, size, the program that opens it, and the published / updated dates. */
export function FileDetails({ product }: { product: ProductDetails }) {
  const rows = [
    {
      icon: FileIcon,
      label: "File type",
      value: product.fileType.toUpperCase(),
    },
    {
      icon: HardDriveIcon,
      label: "File size",
      value: formatFileSize(product.fileSize),
    },
    {
      icon: MonitorIcon,
      label: "Opens with",
      value: opensWith[product.fileType],
    },
    {
      icon: CalendarPlusIcon,
      label: "Published",
      value: formatDate(product.createdAt),
    },
    {
      icon: CalendarClockIcon,
      label: "Last updated",
      value: formatDate(product.updatedAt),
    },
  ]

  return (
    <section
      aria-labelledby="file-heading"
      className="rounded-3xl border border-border bg-card p-5 sm:p-7"
    >
      <h2
        id="file-heading"
        className="font-display text-2xl font-extrabold tracking-tight text-foreground"
      >
        File details
      </h2>
      <dl className="mt-3 divide-y divide-border/70">
        {rows.map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex items-center gap-3 py-3">
            <Icon aria-hidden="true" className="size-5 text-muted-foreground" />
            <dt className="text-[15px] text-muted-foreground">{label}</dt>
            <dd className="ml-auto text-right text-[15px] font-semibold text-foreground">
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
