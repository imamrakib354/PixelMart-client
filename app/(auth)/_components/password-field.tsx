"use client"

import { useState } from "react"
import { EyeIcon, EyeOffIcon } from "lucide-react"

import { authInputClass, authLabelClass } from "./auth-field-styles"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

type PasswordFieldProps = {
  id: string
  name: string
  label: string
  placeholder: string
  autoComplete: "current-password" | "new-password"
}

/** Password input with a show/hide toggle (the only local state; no auth logic). */
export function PasswordField({
  id,
  name,
  label,
  placeholder,
  autoComplete,
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false)
  const Icon = visible ? EyeOffIcon : EyeIcon

  return (
    <div className="space-y-2">
      <Label htmlFor={id} className={authLabelClass}>
        {label}
      </Label>
      <div className="relative">
        <Input
          id={id}
          name={name}
          type={visible ? "text" : "password"}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required
          className={cn(authInputClass, "pr-12")}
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
    </div>
  )
}
