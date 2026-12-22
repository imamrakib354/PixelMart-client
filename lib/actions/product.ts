"use server"

import { headers } from "next/headers"

import { auth } from "@/lib/auth"
import { apiFetch, publicFetch } from "@/lib/helpers/api-fetch"
import { toQueryString } from "@/lib/helpers/query-string"
import type { ListQuery } from "@/lib/types/orderTypes"
import type {
  ActionResult,
  Category,
  ProductDetails,
  ProductPayload,
  ProductUploadUrl,
  PublicProductsQuery,
  PublicProductsResult,
  SellerProductsResult,
} from "@/lib/types/productTypes"

const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"]
const MAX_IMAGE_BYTES = 2 * 1024 * 1024
const NETWORK_ERROR = "Could not reach the server. Please try again."

/** Loads active categories for the dropdown (GET /categories). */
export async function getCategories(): Promise<Category[]> {
  try {
    const response = await publicFetch("/categories")
    if (!response.ok) return []
    const data = await response.json()
    return data.categories ?? []
  } catch {
    return []
  }
}

/**
 * Loads one page of approved products for Explore and the homepage (GET /products, no login).
 * The API does all searching, filtering, sorting and paging; empty values are not sent.
 */
export async function getPublicProducts(
  query: Partial<PublicProductsQuery>,
  limit = 9
): Promise<ActionResult<PublicProductsResult>> {
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(query)) {
    if (value) params.set(key, value)
  }
  params.set("limit", String(limit))

  try {
    const response = await publicFetch(`/products?${params}`)
    const data = await response.json().catch(() => null)
    if (!response.ok || !Array.isArray(data?.products)) {
      return { error: data?.message ?? "Could not load products." }
    }
    return data as PublicProductsResult
  } catch {
    return { error: NETWORK_ERROR }
  }
}

/** Loads one approved product (GET /products/:id, no login). Null when it does not exist. */
export async function getProductDetails(
  id: string
): Promise<ProductDetails | null> {
  const response = await publicFetch(`/products/${encodeURIComponent(id)}`)
  if (response.status === 404) return null
  if (!response.ok) throw new Error("Could not load the product.")
  const { product } = await response.json()
  return product
}

/** One page of the signed-in seller's own products with their sales and rating. */
export async function getMyProducts(
  query: ListQuery
): Promise<ActionResult<SellerProductsResult>> {
  try {
    const response = await apiFetch(`/products/mine${toQueryString(query)}`)
    const data = await response.json().catch(() => null)
    if (!response.ok || !data?.products) {
      return { error: data?.message ?? "Could not load your products." }
    }
    return data
  } catch {
    return { error: NETWORK_ERROR }
  }
}

/** Asks the API for a one-time product file upload token (POST /products/upload-url). */
export async function getProductUploadUrl(file: {
  fileName: string
  fileSize: number
  mimeType: string
}): Promise<ActionResult<ProductUploadUrl>> {
  try {
    const response = await apiFetch("/products/upload-url", {
      method: "POST",
      body: JSON.stringify(file),
    })
    const data = await response.json().catch(() => null)
    if (!response.ok || !data?.token) {
      return { error: data?.message ?? "Could not prepare the file upload." }
    }
    return {
      storageKey: data.storageKey,
      token: data.token,
      contentType: data.contentType,
    }
  } catch {
    return { error: NETWORK_ERROR }
  }
}

/** Uploads one product image to ImgBB. The API key stays on the server. */
export async function uploadProductImage(
  formData: FormData
): Promise<ActionResult<{ url: string }>> {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) return { error: "Please sign in to upload images." }

  const apiKey = process.env.IMGBB_API_KEY
  if (!apiKey) return { error: "Image upload is not configured." }

  const file = formData.get("image")
  if (!(file instanceof File)) return { error: "No image was provided." }
  if (!IMAGE_TYPES.includes(file.type)) {
    return { error: "Only JPG, PNG or WebP images are allowed." }
  }
  if (file.size > MAX_IMAGE_BYTES)
    return { error: "Each image must be 2MB or smaller." }

  const body = new FormData()
  body.append("image", file)

  try {
    const response = await fetch(
      `https://api.imgbb.com/1/upload?key=${apiKey}`,
      {
        method: "POST",
        body,
      }
    )
    const result = await response.json().catch(() => null)
    const url: string | undefined = result?.data?.url
    if (!response.ok || !url)
      return { error: "Image upload failed. Please try again." }
    return { url }
  } catch {
    return { error: "Image upload failed. Please try again." }
  }
}

/** Saves the product record (POST /products). The status is set by the API. */
export async function createProduct(
  payload: ProductPayload
): Promise<ActionResult<{ productId: string }>> {
  try {
    const response = await apiFetch("/products", {
      method: "POST",
      body: JSON.stringify(payload),
    })
    const data = await response.json().catch(() => null)
    if (!response.ok || !data?.productId) {
      return { error: data?.message ?? "Could not submit the product." }
    }
    return { productId: data.productId }
  } catch {
    return { error: NETWORK_ERROR }
  }
}
