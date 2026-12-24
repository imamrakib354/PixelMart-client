// Types for the AI routes (lib/actions/ai.ts).
import type { PublicProduct } from "@/lib/types/productTypes"

/** A real product and the AI's reason for choosing it ("" when the simple search answered). */
export type AiProduct = PublicProduct & { reason: string }

/** Answer of POST /ai/recommend. `products` is empty when nothing suitable was found. */
export type AiRecommendation = { answer: string; products: AiProduct[] }
