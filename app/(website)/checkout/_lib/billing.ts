import type { Gateway } from "@/lib/types/paymentTypes"

// Billing details SSLCommerz needs for a payment session. The API checks them again.

export const gatewayNames: Record<Gateway, string> = {
  stripe: "Stripe",
  sslcommerz: "SSLCommerz",
}

export type BillingField = "phone" | "address" | "city" | "postcode"

export type BillingErrors = Partial<Record<BillingField, string>>

/** Simple checks for the billing form. An empty object means everything is fine. */
export function validateBilling(formData: FormData): BillingErrors {
  const value = (name: BillingField) => String(formData.get(name) ?? "").trim()
  const errors: BillingErrors = {}

  if (!/^(\+?88)?01[3-9]\d{8}$/.test(value("phone").replace(/[\s-]/g, ""))) {
    errors.phone = "Enter a Bangladeshi mobile number, such as 01712 345678."
  }
  if (value("address").length < 5)
    errors.address = "Enter your billing address."
  if (value("city").length < 2) errors.city = "Enter your city."
  if (!/^\d{4}$/.test(value("postcode"))) {
    errors.postcode = "Enter the 4-digit postal code."
  }
  return errors
}
