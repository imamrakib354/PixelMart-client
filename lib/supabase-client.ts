import { createClient } from "@supabase/supabase-js"

// Browser client used only for direct uploads to the private product bucket.
// It holds the publishable key only; uploads are allowed by a one-time token from the API.
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "",
  { auth: { persistSession: false, autoRefreshToken: false } }
)

/** Private bucket that holds product files (ZIP, PDF, FIG, PSD, PPTX). */
export const PRODUCT_BUCKET = "pixelmart-products"
