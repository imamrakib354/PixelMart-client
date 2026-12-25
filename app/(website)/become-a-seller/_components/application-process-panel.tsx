import { LayersIcon } from "lucide-react"

const steps = [
  {
    title: "Submit application",
    text: "Fill in your store details and send your application.",
  },
  {
    title: "Get reviewed",
    text: "Our admin will review your application and verify your store.",
  },
  {
    title: "Start selling",
    text: "Once approved, you can set up your store and publish your products.",
  },
]

/** "Application process" card shown beside the form (stacks under it on mobile). */
export function ApplicationProcessPanel() {
  return (
    <aside
      aria-labelledby="application-process-title"
      className="rounded-2xl border border-border bg-card p-6 shadow-[0_24px_48px_-24px_rgb(var(--shadow-ink)/0.28)] sm:p-8"
    >
      <h2
        id="application-process-title"
        className="flex items-center gap-3 font-display text-xl font-bold text-foreground"
      >
        <LayersIcon aria-hidden="true" className="size-6 text-primary" />
        Application process
      </h2>
      <p className="mt-3 text-[15px] text-muted-foreground">
        A quick and simple process to become a seller on PixelMart.
      </p>

      <ol className="mt-6 space-y-6">
        {steps.map((step, index) => (
          <li key={step.title} className="relative flex gap-4">
            {index < steps.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute top-9 left-[15px] h-[calc(100%-0.25rem)] border-l-2 border-dashed border-primary/30"
              />
            )}
            <span className="relative flex size-8 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-card text-sm font-bold text-primary">
              {index + 1}
            </span>
            <div>
              <h3 className="text-[15px] font-bold text-foreground">
                {step.title}
              </h3>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {step.text}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </aside>
  )
}
