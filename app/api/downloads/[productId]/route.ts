import { apiFetch } from "@/lib/helpers/api-fetch"

/**
 * Passes a purchased file from Express to the browser. The signed-in user's JWT is added here, on
 * the server, and Express checks the purchase. No storage link is ever sent to the browser.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ productId: string }> }
) {
  const { productId } = await params
  try {
    const response = await apiFetch(
      `/downloads/${encodeURIComponent(productId)}`
    )
    const headers = new Headers({ "Cache-Control": "private, no-store" })
    for (const name of ["Content-Type", "Content-Disposition"]) {
      const value = response.headers.get(name)
      if (value) headers.set(name, value)
    }
    return new Response(response.body, { status: response.status, headers })
  } catch {
    return Response.json(
      { message: "Could not reach the server. Please try again." },
      { status: 502 }
    )
  }
}
