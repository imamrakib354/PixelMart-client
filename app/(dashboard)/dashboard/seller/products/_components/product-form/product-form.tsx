"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { toast } from "react-toastify"

import { FormFooter } from "./form-footer"
import { PricingCard } from "./pricing-card"
import { ProductFileCard } from "./product-file-card"
import { ProductImagesCard, type PickedImage } from "./product-images-card"
import { ProductInformationCard } from "./product-information-card"
import {
  createProduct,
  getProductUploadUrl,
  updateProduct,
  uploadProductImage,
} from "@/lib/actions/product"
import {
  fileTypeFromName,
  MAX_PRODUCT_FILE_BYTES,
} from "@/lib/data/product-file-types"
import { PRODUCT_BUCKET, supabase } from "@/lib/supabase-client"
import type { Category, SellerProduct } from "@/lib/types/productTypes"
import { cn } from "@/lib/utils"
import { isHttpsUrl } from "@/lib/validation"

const MAX_IMAGE_BYTES = 2 * 1024 * 1024
const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"]

// Saved images have no file, so there is nothing to check.
function imageError(file?: File) {
  if (!file) return null
  if (!IMAGE_TYPES.includes(file.type))
    return "Images must be JPG, PNG or WebP."
  if (file.size > MAX_IMAGE_BYTES) return "Each image must be 2MB or smaller."
  return null
}

/**
 * The form for a new product, and for editing one (`product`): then every field starts with the
 * saved value. New images and a new file are uploaded first; the product is saved as pending.
 */
export function ProductForm({
  categories,
  product,
  onSaved,
}: {
  categories: Category[]
  product?: SellerProduct
  /** Closes the edit dialog. */
  onSaved?: () => void
}) {
  const router = useRouter()
  const [submitting, setSubmitting] = useState(false)
  const [tags, setTags] = useState<string[]>(product?.tags ?? [])
  const [thumbnail, setThumbnail] = useState<PickedImage | null>(
    product ? { preview: product.thumbnailUrl } : null
  )
  const [previews, setPreviews] = useState<PickedImage[]>(
    product?.previewImages.map((preview) => ({ preview })) ?? []
  )
  const [productFile, setProductFile] = useState<File | null>(null)

  // Returns the address of an image: saved images already have one, new files are uploaded.
  async function uploadImage(image: PickedImage) {
    if (!image.file) return image.preview
    const body = new FormData()
    body.append("image", image.file)
    const result = await uploadProductImage(body)
    if (result.error !== undefined) throw new Error(result.error)
    return result.url
  }

  // One-time permission, then the file goes straight from the browser to the private bucket.
  async function uploadProductFile(file: File) {
    const permission = await getProductUploadUrl({
      fileName: file.name,
      fileSize: file.size,
      mimeType: file.type,
    })
    if (permission.error !== undefined) throw new Error(permission.error)

    const { error } = await supabase.storage
      .from(PRODUCT_BUCKET)
      .uploadToSignedUrl(permission.storageKey, permission.token, file, {
        contentType: permission.contentType,
      })
    if (error) throw new Error(error.message)
    return { storageKey: permission.storageKey, fileName: file.name }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const text = (key: string) => String(form.get(key) ?? "").trim()

    const name = text("name")
    const categoryId = text("category")
    const shortDescription = text("shortDescription")
    const fullDescription = text("fullDescription")
    const regularPrice = Number(text("price"))
    const discountText = text("discountPrice")
    const discountPrice = discountText ? Number(discountText) : undefined
    const thumbnailLink = text("thumbnailUrl")

    // Validation: stop at the first problem and tell the seller what to fix.
    const problem =
      name.length < 3 || name.length > 100
        ? "Product name must be 3 to 100 characters."
        : !categoryId
          ? "Choose a category."
          : shortDescription.length < 20 || shortDescription.length > 200
            ? "Short description must be 20 to 200 characters."
            : fullDescription.length < 100 || fullDescription.length > 5000
              ? "Full description must be 100 to 5000 characters."
              : tags.length < 1
                ? "Add at least one tag."
                : !(regularPrice >= 10 && regularPrice <= 100000)
                  ? "Regular price must be between 10 and 100,000 BDT."
                  : discountPrice !== undefined &&
                      !(discountPrice >= 10 && discountPrice < regularPrice)
                    ? "Discount price must be at least 10 and lower than the regular price."
                    : !thumbnail && !thumbnailLink
                      ? "Add a thumbnail image."
                      : thumbnail && imageError(thumbnail.file)
                        ? imageError(thumbnail.file)
                        : !thumbnail && !isHttpsUrl(thumbnailLink)
                          ? "Thumbnail URL must start with https://"
                          : previews.length < 1
                            ? "Add at least one preview image."
                            : (previews
                                .map((p) => imageError(p.file))
                                .find(Boolean) ??
                                null) ||
                              (!productFile
                                ? product
                                  ? null
                                  : "Add the product file."
                                : !fileTypeFromName(productFile.name)
                                  ? "The product file must be a ZIP, PDF, FIG, PSD or PPTX file."
                                  : productFile.size === 0
                                    ? "The product file is empty."
                                    : productFile.size > MAX_PRODUCT_FILE_BYTES
                                      ? "The product file must be 50 MB or smaller."
                                      : null)
    if (problem) {
      toast.error(problem)
      return
    }

    setSubmitting(true)
    try {
      // Images go to ImgBB one at a time through the server.
      const thumbnailUrl = thumbnail
        ? await uploadImage(thumbnail)
        : thumbnailLink
      const previewImages: string[] = []
      for (const preview of previews) {
        previewImages.push(await uploadImage(preview))
      }

      const newFile = productFile ? await uploadProductFile(productFile) : {}

      // The API sets the seller and the pending status.
      const payload = {
        categoryId,
        name,
        shortDescription,
        fullDescription,
        thumbnailUrl,
        previewImages,
        pricePaisa: Math.round(regularPrice * 100),
        ...(discountPrice !== undefined
          ? { discountPricePaisa: Math.round(discountPrice * 100) }
          : {}),
        tags,
        ...newFile,
      }
      const result = product
        ? await updateProduct(product.id, payload)
        : await createProduct(payload)
      if (result.error !== undefined) throw new Error(result.error)

      if (product) {
        toast.success("Product updated! It is pending admin approval.")
        onSaved?.()
        router.refresh()
      } else {
        toast.success("Product submitted! It is pending admin approval.")
        router.push("/dashboard/seller/products")
      }
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not save the product."
      )
      setSubmitting(false)
    }
  }

  return (
    <form
      aria-label={product ? "Edit product" : "Add digital product"}
      onSubmit={handleSubmit}
      noValidate
      className={product ? "flex min-h-0 flex-col" : "space-y-5"}
    >
      {/* In the edit dialog only the fields scroll, so the buttons stay in view. */}
      <div
        className={cn(
          "grid grid-cols-1 items-start gap-5",
          product
            ? "min-h-0 overflow-y-auto p-4 sm:p-6 lg:grid-cols-2"
            : "xl:grid-cols-[1.15fr_1fr]"
        )}
      >
        <div className="space-y-5">
          <ProductInformationCard
            categories={categories}
            product={product}
            tags={tags}
            onTagsChange={setTags}
          />
          <PricingCard product={product} />
        </div>
        <div className="space-y-5">
          <ProductImagesCard
            thumbnail={thumbnail}
            onThumbnailChange={setThumbnail}
            previews={previews}
            onPreviewsChange={setPreviews}
          />
          <ProductFileCard
            file={productFile}
            onFileChange={setProductFile}
            product={product}
          />
        </div>
      </div>
      <FormFooter submitting={submitting} editing={!!product} />
    </form>
  )
}
