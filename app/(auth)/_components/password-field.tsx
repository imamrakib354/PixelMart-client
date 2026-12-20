"use client"

import { useState } from "react"
import { EyeIcon, EyeOffIcon, type LucideIcon } from "lucide-react"

import { authInputClass, authLabelClass } from "./auth-field-styles"
import { FieldError } from "./field-error"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

type PasswordFieldProps = {
  id: string
  name: string
  label: string
  placeholder: string
  autoComplete: "current-password" | "new-password"
  /** Optional leading icon (used by the register design). */
  icon?: LucideIcon
  /** Validation message; also marks the input invalid. */
  error?: string
  /** Shows the red asterisk used by the register design. */
  required?: boolean
}

/** Password input with a show/hide toggle (the only local state). Uncontrolled like AuthField. */
export function PasswordField({
  id,
  name,
  label,
  placeholder,
  autoComplete,
  icon: LeadingIcon,
  error,
  required = true,
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false)
  const Icon = visible ? EyeOffIcon : EyeIcon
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
        {LeadingIcon && (
          <LeadingIcon
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-brand-steel"
          />
        )}
        <Input
          id={id}
          name={name}
          type={visible ? "text" : "password"}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cn(authInputClass, "pr-12", LeadingIcon && "pl-11")}
        />
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          aria-label={
            visible
              ? `Hide ${label.toLowerCase()}`
              : `Show ${label.toLowerCase()}`
          }
          aria-pressed={visible}
          aria-controls={id}
          className="absolute top-1/2 right-1.5 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-md text-brand-midnight transition-colors duration-150 outline-none hover:bg-brand-tint hover:text-brand-teal-hover focus-visible:ring-2 focus-visible:ring-brand-teal"
        >
          <Icon aria-hidden="true" className="size-5" />
        </button>
      </div>
      <FieldError id={errorId} message={error} />
    </div>
  )
}
