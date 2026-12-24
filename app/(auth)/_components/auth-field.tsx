import type { LucideIcon } from "lucide-react"

import { authInputClass, authLabelClass } from "./auth-field-styles"
import { FieldError } from "./field-error"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

type AuthFieldProps = {
  id: string
  name: string
  label: string
  type?: "text" | "email"
  placeholder: string
  autoComplete?: string
  /** Optional leading icon (used by the register design). */
  icon?: LucideIcon
  /** Validation message; also marks the input invalid. */
  error?: string
  /** Shows the red asterisk used by the register design. */
  required?: boolean
}

/** Labelled text input for auth forms. Uncontrolled: read values with FormData on submit. */
export function AuthField({
  id,
  name,
  label,
  type = "text",
  placeholder,
  autoComplete,
  icon: Icon,
  error,
  required = true,
}: AuthFieldProps) {
  const errorId = `${id}-error`

  return (
    <div className="space-y-2">
      <Label htmlFor={id} className={authLabelClass}>
        {label}
        {required && (
          <span aria-hidden="true" className="text-destructive">
            *
          </span>
        )}
      </Label>
      <div className="relative">
        {Icon && (
          <Icon
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-muted-foreground"
          />
        )}
        <Input
          id={id}
          name={name}
          type={type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cn(authInputClass, Icon && "pl-11")}
        />
      </div>
      <FieldError id={errorId} message={error} />
    </div>
  )
}
