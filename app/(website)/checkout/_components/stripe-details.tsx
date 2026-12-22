import { MethodChips } from "./method-chips"
import { NextSteps } from "./next-steps"

/** Shown when Stripe is chosen. Card details are typed on Stripe's page, never here. */
export function StripeDetails() {
  return (
    <div className="space-y-4">
      <MethodChips methods={["Visa", "Mastercard", "American Express"]} />
      <NextSteps gatewayName="Stripe" />
    </div>
  )
}
