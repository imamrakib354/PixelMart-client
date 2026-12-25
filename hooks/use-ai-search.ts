"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"

import { getRecommendations } from "@/lib/actions/ai"
import { saveAiSearch } from "@/lib/ai-search"

/**
 * The AI product search, used by the homepage hero and Explore (the plain keyword search is
 * `/products?search=…`). The text goes to the AI and its suggestions open on Explore (`?ai=<id>`). An empty search opens the
 * recommended products instead.
 */
export function useAiSearch() {
  const router = useRouter()
  const [query, setQuery] = useState("")
  const [error, setError] = useState("")
  const [isAsking, startAsking] = useTransition()

  function search(text: string) {
    const message = text.trim()
    setError("")
    startAsking(async () => {
      if (!message) {
        router.push("/products?for=you")
        return
      }
      const result = await getRecommendations(message).catch(() => ({
        error: "Could not reach the server. Please try again.",
      }))
      if (result.error !== undefined) {
        setError(result.error)
        return
      }
      const id = String(Date.now())
      saveAiSearch({ id, message, ...result })
      router.push(`/products?ai=${id}`)
    })
  }

  /** Puts a suggestion in the field and searches for it. */
  function searchFor(text: string) {
    setQuery(text)
    search(text)
  }

  function clear() {
    setQuery("")
    setError("")
  }

  return { query, setQuery, error, isAsking, search, searchFor, clear }
}
