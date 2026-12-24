import { ShieldCheckIcon } from "lucide-react"

/** What happens after pressing Pay, and the promise about card data. */
export function NextSteps({ gatewayName }: { gatewayName: string }) {
  const steps = [
    `You continue to ${gatewayName}'s secure page.`,
    "You pay there and come back to PixelMart.",
    "We verify the payment and unlock your download.",
  ]

  return (
    <div className="rounded-xl bg-card p-4 ring-1 ring-border">
      <p className="flex items-center gap-2 font-bold text-foreground">
        <ShieldCheckIcon
          aria-hidden="true"
          className="size-5 text-primary"
        />
        Pay securely with {gatewayName}
      </p>
      <ol className="mt-3 space-y-2">
        {steps.map((step, index) => (
          <li
            key={step}
            className="flex items-start gap-2.5 text-[15px] text-muted-foreground"
          >
            <span
              aria-hidden="true"
              className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground"
            >
              {index + 1}
            </span>
            {step}
          </li>
        ))}
      </ol>
      <p className="mt-3 border-t border-border pt-3 text-sm text-muted-foreground">
        PixelMart never sees or stores your card details.
      </p>
    </div>
  )
}
