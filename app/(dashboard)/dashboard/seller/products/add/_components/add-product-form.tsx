"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { toast } from "react-toastify"

import { AddProductFooter } from "./add-product-footer"
import { PricingCard } from "./pricing-card"
import { ProductFileCard } from "./product-file-card"
import { ProductImagesCard, type PickedImage } from "./product-images-card"
import { ProductInformationCard } from "./product-information-card"
import {
  createProduct,
  getProductUploadUrl,
  uploadProductImage,
} from "@/lib/actions/product"
import {
  fileTypeFromName,
  MAX_PRODUCT_FILE_BYTES,
} from "@/lib/data/product-file-types"
import { PRODUCT_BUCKET, supabase } from "@/lib/supabase-client"
import type { Category } from "@/lib/types/productTypes"

const MAX_IMAGE_BYTES = 2 * 1024 * 1024
const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"]

function isHttpsUrl(value: string) {
  try {
    return new URL(value).protocol === "https:"
  } catch {
    return false
  }
}

function imageError(file: File) {
  if (!IMAGE_TYPES.includes(file.type))
    return "Images must be JPG, PNG or WebP."
  if (file.size > MAX_IMAGE_BYTES) return "Each image must be 2MB or smaller."
  return null
}

/** Add Product form: validates, uploads images and the product file, then saves the product as pending. */
export function AddProductForm({ categories }: { categories: Category[] }) {
  const router = useRouter()
  const [submitting, setSubmitting] = useState(false)
  const [tags, setTags] = useState<string[]>([])
  const [thumbnail, setThumbnail] = useState<PickedImage | null>(null)
  const [previews, setPreviews] = useState<PickedImage[]>([])
  const [productFile, setProductFile] = useState<File | null>(null)

  async function uploadImage(file: File) {
    const body = new FormData()
    body.append("image", file)
    const result = await uploadProductImage(body)
    if (result.error !== undefined) throw new Error(result.error)
    return result.url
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
                                ? "Add the product file."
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
    if (!productFile) return

    setSubmitting(true)
    try {
      // 1-2. Images go to ImgBB one at a time through the server.
      const thumbnailUrl = thumbnail
        ? await uploadImage(thumbnail.file)
        : thumbnailLink
      const previewImages: string[] = []
      for (const preview of previews) {
        previewImages.push(await uploadImage(preview.file))
      }

      // 3. One-time permission, then the file goes straight from the browser to the private bucket.
      const permission = await getProductUploadUrl({
        fileName: productFile.name,
        fileSize: productFile.size,
        mimeType: productFile.type,
      })
      if (permission.error !== undefined) throw new Error(permission.error)

      const { error } = await supabase.storage
        .from(PRODUCT_BUCKET)
        .uploadToSignedUrl(
          permission.storageKey,
          permission.token,
          productFile,
          { contentType: permission.contentType }
        )
      if (error) throw new Error(error.message)

      // 4. Save the product (the API sets seller and pending status).
      const result = await createProduct({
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
        storageKey: permission.storageKey,
        fileName: productFile.name,
      })
      if (result.error !== undefined) throw new Error(result.error)

      toast.success("Product submitted! It is pending admin approval.")
      router.push("/dashboard/seller/products")
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not submit the product."
      )
      setSubmitting(false)
    }
  }

  return (
    <form
      aria-label="Add digital product"
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5"
    >
      <div className="grid items-start gap-5 xl:grid-cols-[1.15fr_1fr]">
        <div className="space-y-5">
          <ProductInformationCard
            categories={categories}
            tags={tags}
            onTagsChange={setTags}
          />
          <PricingCard />
        </div>
        <div className="space-y-5">
          <ProductImagesCard
            thumbnail={thumbnail}
            onThumbnailChange={setThumbnail}
            previews={previews}
            onPreviewsChange={setPreviews}
          />
          <ProductFileCard file={productFile} onFileChange={setProductFile} />
        </div>
      </div>
      <AddProductFooter submitting={submitting} />
    </form>
  )
}
