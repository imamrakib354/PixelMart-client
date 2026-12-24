"use server"

// The browser never talks to Gemini: these actions call Express, and only Express has the API key.
import { headers } from "next/headers"

import { apiFetch } from "@/lib/helpers/api-fetch"
import type { AiRecommendation } from "@/lib/types/aiTypes"
import type { ActionResult } from "@/lib/types/productTypes"

/** Sends one message to an AI route. A signed-in user's JWT is added by apiFetch. */
async function sendMessage(path: string, message: string) {
  try {
    const visitor = (await headers()).get("x-forwarded-for")
    const response = await apiFetch(path, {
      method: "POST",
      body: JSON.stringify({ message }),
      // Express counts AI requests per visitor, so it needs the visitor's address.
      headers: visitor ? { "X-Forwarded-For": visitor } : {},
    })
    const data = await response.json().catch(() => null)
    if (!response.ok || !data?.answer) {
      return { error: data?.message ?? "The AI could not answer." }
    }
    return data
  } catch {
    return { error: "Could not reach the server. Please try again." }
  }
}

/** Finds products for a description, e.g. "a website template under 1500 taka". */
export async function getRecommendations(
  message: string
): Promise<ActionResult<AiRecommendation>> {
  return sendMessage("/ai/recommend", message)
}

/** Answers one question about PixelMart for the Help Center. */
export async function askSupport(
  message: string
): Promise<ActionResult<{ answer: string }>> {
  return sendMessage("/ai/chat", message)
}
