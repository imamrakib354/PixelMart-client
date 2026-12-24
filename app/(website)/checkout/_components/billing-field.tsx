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
        className="text-sm font-bold text-foreground"
      >
        {label}
      </label>
      <input
        id={`billing-${name}`}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          "mt-1.5 h-12 w-full rounded-xl border bg-field px-4 text-base text-foreground outline-none placeholder:text-muted-foreground/70 focus-visible:ring-3",
          error
            ? "border-destructive focus-visible:ring-destructive-border"
            : "border-input focus-visible:border-primary focus-visible:ring-ring/20"
        )}
        {...inputProps}
      />
      {error && (
        <p id={errorId} className="mt-1.5 text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
