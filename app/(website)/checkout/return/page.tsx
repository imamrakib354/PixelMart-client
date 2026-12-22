import type { Metadata } from "next"
import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { ResultView } from "./_components/result-view"
import { cancelStripePayment, getPaymentStatus } from "@/lib/actions/payment"
import { auth } from "@/lib/auth"

export const metadata: Metadata = {
  title: "Payment status",
  robots: { index: false },
}

/**
 * Where both gateways send the buyer back: /checkout/return?payment=<transactionId>.
 * The API checks the payment with the gateway; coming back here proves nothing by itself.
 */
export default async function PaymentReturnPage({
  searchParams,
}: {
  searchParams: Promise<{ payment?: string | string[] }>
}) {
  const transactionId = String((await searchParams).payment ?? "")
  const returnPath = `/checkout/return?payment=${encodeURIComponent(transactionId)}`

  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect(`/login?redirect=${encodeURIComponent(returnPath)}`)

  const payment = await getPaymentStatus(transactionId)

  async function cancelPayment() {
    "use server"
    await cancelStripePayment(transactionId)
    // Load the page again: it shows the status saved by the API.
    redirect(returnPath)
  }

  return (
    <ResultView
      transactionId={transactionId}
      payment={payment}
      cancelAction={cancelPayment}
    />
  )
}
