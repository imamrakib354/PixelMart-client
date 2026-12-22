import type { Metadata } from "next"
import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { CheckoutForm } from "./_components/checkout-form"
import { CheckoutHeader } from "./_components/checkout-header"
import { CheckoutNotice } from "./_components/checkout-notice"
import { Container } from "@/components/shared/container"
import { getQuote } from "@/lib/actions/payment"
import { auth } from "@/lib/auth"

export const metadata: Metadata = {
  title: "Checkout",
  robots: { index: false },
}

/**
 * Checkout: /checkout?ids=<productId>,<productId>&gateway=<stripe|sslcommerz>. Prices come from the API, never from the URL.
 * Guests sign in first and come back; only buyer accounts can purchase.
 */
export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{
    ids?: string | string[]
    gateway?: string | string[]
  }>
}) {
  const query = await searchParams
  const ids = String(query.ids ?? "")
  const productIds = ids.split(",").filter(Boolean)
  const session = await auth.api.getSession({ headers: await headers() })
  const user = session?.user

  if (!user) {
    const back = ids ? `/checkout?ids=${ids}` : "/checkout"
    redirect(`/login?redirect=${encodeURIComponent(back)}`)
  }

  if (user.role !== "buyer") {
    return (
      <CheckoutNotice
        title="Buyer accounts only"
        message="Seller and admin accounts cannot purchase products."
        href="/products"
        linkLabel="Explore products"
      />
    )
  }

  if (productIds.length === 0) {
    return (
      <CheckoutNotice
        title="Nothing to check out"
        message="Choose a product and press Buy now to pay for it."
        href="/products"
        linkLabel="Explore products"
      />
    )
  }

  const quote = await getQuote(productIds)
  if (quote.error !== undefined) {
    return (
      <CheckoutNotice
        title="This order cannot be paid"
        message={quote.error}
        href="/products"
        linkLabel="Explore products"
      />
    )
  }

  return (
    <Container className="max-w-6xl space-y-5 py-6 lg:py-8">
      <CheckoutHeader items={quote.items} />
      <CheckoutForm
        quote={quote}
        initialGateway={
          query.gateway === "sslcommerz" ? "sslcommerz" : "stripe"
        }
        buyer={{ name: user.name, email: user.email, image: user.image }}
      />
    </Container>
  )
}
