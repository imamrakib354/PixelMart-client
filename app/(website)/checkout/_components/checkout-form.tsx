"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { CreditCardIcon, LandmarkIcon } from "lucide-react"
import { toast } from "react-toastify"

import { GatewayOption } from "./gateway-option"
import { OrderSummary } from "./order-summary"
import { SslcommerzDetails } from "./sslcommerz-details"
import { StripeDetails } from "./stripe-details"
import {
  gatewayNames,
  validateBilling,
  type BillingErrors,
  type BillingField,
} from "../_lib/billing"
import { SellerAvatar } from "@/components/product/seller-avatar"
import { startPayment } from "@/lib/actions/payment"
import type { Gateway, Quote } from "@/lib/types/paymentTypes"

/** Choose a gateway and pay. Card and wallet details are only typed on the gateway's own page. */
export function CheckoutForm({
  quote,
  buyer,
  initialGateway,
}: {
  quote: Quote
  initialGateway: Gateway
  buyer: { name: string; email: string; image?: string | null }
}) {
  const router = useRouter()
  const [gateway, setGateway] = useState<Gateway>(initialGateway)
  const [errors, setErrors] = useState<BillingErrors>({})
  const [isPaying, setIsPaying] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    if (gateway === "sslcommerz") {
      const found = validateBilling(formData)
      setErrors(found)
      const first = Object.keys(found)[0]
      if (first) {
        document.getElementById(`billing-${first}`)?.focus()
        return
      }
    }

    setIsPaying(true)
    const result = await startPayment({
      productIds: quote.items.map((item) => item.productId),
      gateway,
      expectedPaisa: quote.totalPaisa,
      ...(gateway === "sslcommerz" && {
        phone: String(formData.get("phone")),
        address: String(formData.get("address")),
        city: String(formData.get("city")),
        postcode: String(formData.get("postcode")),
      }),
    })

    if (result.error !== undefined) {
      toast.error(result.error)
      setIsPaying(false)
      router.refresh() // Shows the new total when a price has changed.
      return
    }
    // The button stays disabled while the browser opens the payment page.
    window.location.assign(result.url)
  }

  function clearError(field: BillingField) {
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-6"
    >
      <section
        aria-labelledby="payment-heading"
        className="rounded-2xl border border-border bg-card p-5 shadow-[0_14px_34px_-22px_rgb(var(--shadow-ink)/0.35)] sm:p-6"
      >
        <h2
          id="payment-heading"
          className="font-display text-2xl font-extrabold text-foreground"
        >
          Payment method
        </h2>
        <p className="text-[15px] text-muted-foreground">
          Choose how you’d like to pay.
        </p>

        <div
          role="radiogroup"
          aria-labelledby="payment-heading"
          className="mt-4 space-y-3"
        >
          <GatewayOption
            value="stripe"
            name="Stripe"
            description="Credit or debit card"
            icon={CreditCardIcon}
            logo={
              <span className="text-3xl font-extrabold tracking-tighter text-[#635bff] dark:text-[#9c97ff]">
                stripe
              </span>
            }
            selected={gateway === "stripe"}
            onSelect={() => setGateway("stripe")}
          >
            <StripeDetails />
          </GatewayOption>
          <GatewayOption
            value="sslcommerz"
            name="SSLCommerz"
            description="Mobile banking, cards & online banking"
            icon={LandmarkIcon}
            logo={
              <span className="text-base font-extrabold tracking-tight text-[#1b3f7a] italic dark:text-[#9dbdf2]">
                SSL
                <span className="text-[#1487bd] dark:text-[#4fbdeb]">
                  COMMERZ
                </span>
              </span>
            }
            selected={gateway === "sslcommerz"}
            onSelect={() => setGateway("sslcommerz")}
          >
            <SslcommerzDetails errors={errors} onChange={clearError} />
          </GatewayOption>
        </div>

        <div className="mt-5 flex items-center gap-3 border-t border-border pt-4">
          <SellerAvatar name={buyer.name} image={buyer.image} size={44} />
          <div className="min-w-0">
            <p className="text-sm text-muted-foreground">Purchasing as</p>
            <p className="truncate font-bold text-foreground">{buyer.email}</p>
          </div>
        </div>
      </section>

      <div className="lg:sticky lg:top-24">
        <OrderSummary
          quote={quote}
          gatewayName={gatewayNames[gateway]}
          isPaying={isPaying}
        />
      </div>
    </form>
  )
}
