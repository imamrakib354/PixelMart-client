import { cn } from "@/lib/utils"

/** Labelled text input with its error message below. */
export function BillingField({
  name,
  label,
  error,
  className,
  ...inputProps
}: {
  name: string
  label: string
  error?: string
  className?: string
} & Omit<React.ComponentProps<"input">, "name" | "className">) {
  const errorId = `billing-${name}-error`

  return (
    <div className={className}>
      <label
        htmlFor={`billing-${name}`}
        className="text-sm font-bold text-brand-midnight"
      >
        {label}
      </label>
      <input
        id={`billing-${name}`}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          "mt-1.5 h-12 w-full rounded-xl border bg-white px-4 text-base text-brand-midnight outline-none placeholder:text-brand-steel/70 focus-visible:ring-3",
          error
            ? "border-red-400 focus-visible:ring-red-200"
            : "border-brand-border focus-visible:border-brand-teal focus-visible:ring-brand-teal/20"
        )}
        {...inputProps}
      />
      {error && (
        <p id={errorId} className="mt-1.5 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}
