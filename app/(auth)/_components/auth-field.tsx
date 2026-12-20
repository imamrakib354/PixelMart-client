import { authInputClass, authLabelClass } from "./auth-field-styles"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type AuthFieldProps = {
  id: string
  name: string
  label: string
  type?: "text" | "email"
  placeholder: string
  autoComplete?: string
}

/** Labelled text input for auth forms. Presentation only; no value or validation logic yet. */
export function AuthField({
  id,
  name,
  label,
  type = "text",
  placeholder,
  autoComplete,
}: AuthFieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className={authLabelClass}>
        {label}
      </Label>
      <Input
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required
        className={authInputClass}
      />
    </div>
  )
}
