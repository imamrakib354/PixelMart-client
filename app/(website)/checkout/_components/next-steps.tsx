import { ShieldCheckIcon } from "lucide-react"

/** What happens after pressing Pay, and the promise about card data. */
export function NextSteps({ gatewayName }: { gatewayName: string }) {
  const steps = [
    `You continue to ${gatewayName}'s secure page.`,
    "You pay there and come back to PixelMart.",
    "We verify the payment and unlock your download.",
  ]

  return (
    <div className="rounded-xl bg-white p-4 ring-1 ring-brand-border">
      <p className="flex items-center gap-2 font-bold text-brand-midnight">
        <ShieldCheckIcon
          aria-hidden="true"
          className="size-5 text-brand-teal"
        />
        Pay securely with {gatewayName}
      </p>
      <ol className="mt-3 space-y-2">
        {steps.map((step, index) => (
          <li
            key={step}
            className="flex items-start gap-2.5 text-[15px] text-brand-steel"
          >
            <span
              aria-hidden="true"
              className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-tint text-xs font-bold text-brand-teal-hover"
            >
              {index + 1}
            </span>
            {step}
          </li>
        ))}
      </ol>
      <p className="mt-3 border-t border-brand-border pt-3 text-sm text-brand-steel">
        PixelMart never sees or stores your card details.
      </p>
    </div>
  )
}
