// Keeps the last AI search in this browser tab. The Explore URL only holds its id (?ai=...), so the
// visitor's own words never appear in a URL, and going back does not ask the AI again.
import type { AiRecommendation } from "@/lib/types/aiTypes"

const STORAGE_KEY = "pixelmart-ai-search"

export type AiSearch = AiRecommendation & { id: string; message: string }

export function saveAiSearch(search: AiSearch) {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(search))
}

/** The saved search as JSON text, or null when there is none. */
export function readAiSearch() {
  return sessionStorage.getItem(STORAGE_KEY)
}
