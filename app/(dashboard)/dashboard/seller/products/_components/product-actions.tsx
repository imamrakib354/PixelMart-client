"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "react-toastify"

import { EditProductDialog } from "./edit-product-dialog"
import { ProductDetailsDialog } from "./product-details-dialog"
import { ConfirmDialog } from "../../../_components/confirm-dialog"
import {
  PixelArchive,
  PixelDelete,
  PixelEdit,
  PixelUnarchive,
  PixelView,
} from "@/components/icons/pixel-icons"
import {
  archiveProduct,
  deleteProduct,
  unarchiveProduct,
} from "@/lib/actions/product"
import type { Category, SellerProduct } from "@/lib/types/productTypes"
import { cn } from "@/lib/utils"

const buttonClass =
  "group/icon pixel-bright inline-flex size-9 items-center justify-center rounded-lg text-foreground transition-colors outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-5"

/** The icon buttons of a product row: view, edit, archive or unarchive, and delete. Each one opens a dialog. */
export function ProductActions({
  product,
  categories,
}: {
  product: SellerProduct
  categories: Category[]
}) {
  const router = useRouter()
  const [dialog, setDialog] = useState<
    "view" | "edit" | "archive" | "delete" | null
  >(null)
  const [busy, setBusy] = useState(false)
  const close = () => setDialog(null)
  const archived = product.status === "archived"

  // Archive, unarchive and delete work the same way: only the action is different.
  async function run(action: typeof archiveProduct) {
    setBusy(true)
    const result = await action(product.id)
    setBusy(false)
    close()
    if (result.error !== undefined) return toast.error(result.error)
    toast.success(result.message)
    router.refresh()
  }

  return (
    <>
      <div className="inline-flex items-center gap-0.5">
        <button
          type="button"
          title="View details"
          aria-label={`View details of ${product.name}`}
          onClick={() => setDialog("view")}
          className={buttonClass}
        >
          <PixelView aria-hidden="true" />
        </button>
        <button
          type="button"
          title="Edit product"
          aria-label={`Edit ${product.name}`}
          onClick={() => setDialog("edit")}
          className={buttonClass}
        >
          <PixelEdit aria-hidden="true" />
        </button>
        <button
          type="button"
          title={archived ? "Unarchive" : "Archive"}
          aria-label={`${archived ? "Unarchive" : "Archive"} ${product.name}`}
          onClick={() => setDialog("archive")}
          className={buttonClass}
        >
          {archived ? (
            <PixelUnarchive aria-hidden="true" />
          ) : (
            <PixelArchive aria-hidden="true" />
          )}
        </button>
        <button
          type="button"
          title="Delete"
          aria-label={`Delete ${product.name}`}
          onClick={() => setDialog("delete")}
          className={cn(
            buttonClass,
            "text-destructive pixel-tint hover:bg-destructive-surface"
          )}
        >
          <PixelDelete aria-hidden="true" />
        </button>
      </div>

      <ProductDetailsDialog
        product={product}
        open={dialog === "view"}
        onOpenChange={close}
      />
      <EditProductDialog
        product={product}
        categories={categories}
        open={dialog === "edit"}
        onOpenChange={close}
      />
      <ConfirmDialog
        open={dialog === "archive"}
        title={archived ? "Unarchive this product?" : "Archive this product?"}
        description={
          !archived
            ? `"${product.name}" will be hidden from the marketplace. Past buyers keep their downloads. You can unarchive it at any time.`
            : product.archiveReason
              ? `An admin archived "${product.name}", so it goes to Pending first. It is public again after an admin approves it.`
              : `"${product.name}" goes back to the status it had before. If it was approved, buyers can see it again at once.`
        }
        confirmLabel={archived ? "Unarchive" : "Archive"}
        busy={busy}
        onCancel={close}
        onConfirm={() => run(archived ? unarchiveProduct : archiveProduct)}
      />
      <ConfirmDialog
        open={dialog === "delete"}
        title="Delete this product?"
        description={`"${product.name}" and its file will be removed permanently. Products that have orders cannot be deleted; archive them instead.`}
        confirmLabel="Delete"
        danger
        busy={busy}
        onCancel={close}
        onConfirm={() => run(deleteProduct)}
      />
    </>
  )
}
