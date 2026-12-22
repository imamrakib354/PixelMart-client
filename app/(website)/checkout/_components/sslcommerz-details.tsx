import { BillingField } from "./billing-field"
import { MethodChips } from "./method-chips"
import { NextSteps } from "./next-steps"
import type { BillingErrors, BillingField as Field } from "../_lib/billing"

/** Shown when SSLCommerz is chosen: accepted methods and the billing details it asks for. */
export function SslcommerzDetails({
  errors,
  onChange,
}: {
  errors: BillingErrors
  onChange: (field: Field) => void
}) {
  return (
    <div className="space-y-4">
      <MethodChips
        methods={["bKash", "Nagad", "Rocket", "Cards", "Net banking"]}
      />

      <fieldset>
        <legend className="font-display text-lg font-extrabold text-brand-midnight">
          Billing details · Bangladesh
        </legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <BillingField
            name="phone"
            label="Phone number"
            type="tel"
            autoComplete="tel"
            placeholder="01XXX XXXXXX"
            error={errors.phone}
            onChange={() => onChange("phone")}
          />
          <BillingField
            name="address"
            label="Billing address"
            autoComplete="street-address"
            placeholder="House, road, area"
            maxLength={50}
            error={errors.address}
            onChange={() => onChange("address")}
          />
          <BillingField
            name="city"
            label="City"
            autoComplete="address-level2"
            placeholder="Dhaka"
            maxLength={50}
            error={errors.city}
            onChange={() => onChange("city")}
          />
          <BillingField
            name="postcode"
            label="Postal code"
            inputMode="numeric"
            autoComplete="postal-code"
            placeholder="1212"
            error={errors.postcode}
            onChange={() => onChange("postcode")}
          />
        </div>
      </fieldset>

      <NextSteps gatewayName="SSLCommerz" />
    </div>
  )
}
