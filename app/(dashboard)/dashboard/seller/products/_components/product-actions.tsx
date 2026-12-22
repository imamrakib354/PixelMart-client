"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ArchiveIcon,
  EyeIcon,
  MoreHorizontalIcon,
  PencilIcon,
  Trash2Icon,
} from "lucide-react"
import { toast } from "react-toastify"

import { ConfirmDialog } from "../../../_components/confirm-dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { SellerProduct } from "@/lib/types/productTypes"

// Explicit colours: the shared menu turns light-on-dark when the system theme is dark.
const itemClass =
  "h-10 gap-3 rounded-lg px-3 text-[15px] font-medium text-brand-midnight focus:bg-brand-tint focus:text-brand-midnight focus:**:text-brand-midnight!"

/** The ⋯ menu of a product row: View details, Edit, Archive and Delete (the last two ask first). */
export function ProductActions({ product }: { product: SellerProduct }) {
  const [dialog, setDialog] = useState<"archive" | "delete" | null>(null)

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label={`Actions for ${product.name}`}
          className="inline-flex size-10 items-center justify-center rounded-lg border border-brand-border bg-white text-brand-midnight transition-colors outline-none hover:bg-brand-porcelain focus-visible:ring-2 focus-visible:ring-brand-teal data-[popup-open]:border-brand-teal data-[popup-open]:bg-brand-tint"
        >
          <MoreHorizontalIcon aria-hidden="true" className="size-5" />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="w-52 rounded-xl border border-brand-border bg-white p-2 text-brand-midnight shadow-[0_12px_32px_rgba(15,23,42,0.12)] ring-0"
        >
          {/* Only approved products have a public page. */}
          {product.status === "approved" && (
            <DropdownMenuItem
              render={<Link href={`/products/${product.id}`} />}
              className={itemClass}
            >
              <EyeIcon aria-hidden="true" />
              View details
            </DropdownMenuItem>
          )}
          <DropdownMenuItem
            onClick={() => toast.info("Editing will be available soon.")}
            className={itemClass}
          >
            <PencilIcon aria-hidden="true" />
            Edit product
          </DropdownMenuItem>
          {product.status !== "archived" && (
            <DropdownMenuItem
              onClick={() => setDialog("archive")}
              className={itemClass}
            >
              <ArchiveIcon aria-hidden="true" />
              Archive
            </DropdownMenuItem>
          )}
          <DropdownMenuSeparator />
          <DropdownMenuItem
            variant="destructive"
            onClick={() => setDialog("delete")}
            className="h-10 gap-3 rounded-lg px-3 text-[15px] font-medium text-red-600 focus:bg-red-50 focus:text-red-600"
          >
            <Trash2Icon aria-hidden="true" />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <ConfirmDialog
        open={dialog === "archive"}
        title="Archive this product?"
        description={`"${product.name}" will be hidden from the marketplace. Past buyers keep their downloads.`}
        confirmLabel="Archive"
        busy={false}
        onCancel={() => setDialog(null)}
        onConfirm={() => {
          setDialog(null)
          toast.info("Archiving will be available soon.")
        }}
      />
      <ConfirmDialog
        open={dialog === "delete"}
        title="Delete this product?"
        description={`"${product.name}" will be removed permanently. Products that have been sold cannot be deleted; archive them instead.`}
        confirmLabel="Delete"
        danger
        busy={false}
        onCancel={() => setDialog(null)}
        onConfirm={() => {
          setDialog(null)
          toast.info("Deleting will be available soon.")
        }}
      />
    </>
  )
}
