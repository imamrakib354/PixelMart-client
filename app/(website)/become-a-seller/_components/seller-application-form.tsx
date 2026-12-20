"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Loader2Icon } from "lucide-react"
import { toast } from "react-toastify"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { createSellerApplication } from "@/lib/actions/seller"
import type { SellerApplicationInput } from "@/lib/types/sellerTypes"
import { getEmailError } from "@/lib/validation"

type Errors = Partial<Record<keyof SellerApplicationInput, string>>

const controlClass =
  "h-12 rounded-lg border-brand-border bg-white px-3.5 text-base text-brand-midnight placeholder:text-brand-steel/80 transition-[border-color,box-shadow] duration-150 hover:border-brand-teal/50 focus-visible:border-brand-teal focus-visible:ring-3 focus-visible:ring-brand-teal/20 md:text-base dark:bg-white"

// Same simple checks as the API (the API is the real check).
function validate(input: SellerApplicationInput): Errors {
  const errors: Errors = {}
  if (input.storeName.length < 3 || input.storeName.length > 60) {
    errors.storeName = "Store name must be 3 to 60 characters."
  }
  if (
    input.storeDescription.length < 20 ||
    input.storeDescription.length > 500
  ) {
    errors.storeDescription = "Description must be 20 to 500 characters."
  }
  const emailError = getEmailError(input.contactEmail)
  if (emailError) errors.contactEmail = emailError
  if (!/^\+?[0-9][0-9\s-]{6,18}[0-9]$/.test(input.contactPhone)) {
    errors.contactPhone = "Enter a valid phone number."
  }
  if (input.portfolioUrl && !/^https?:\/\/\S+\.\S+$/.test(input.portfolioUrl)) {
    errors.portfolioUrl =
      "Enter a valid link starting with http:// or https://."
  }
  return errors
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-[15px] font-bold text-brand-midnight">
        {label}
      </Label>
      {children}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="text-sm font-medium text-destructive"
        >
          {error}
        </p>
      )}
    </div>
  )
}

/** Seller application form. Sends the typed values to the API through a server action. */
export function SellerApplicationForm({
  defaultEmail,
}: {
  defaultEmail: string
}) {
  const router = useRouter()
  const [errors, setErrors] = useState<Errors>({})
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const read = (name: string) => String(form.get(name) ?? "").trim()

    const input: SellerApplicationInput = {
      storeName: read("storeName"),
      storeDescription: read("storeDescription"),
      contactEmail: read("contactEmail"),
      contactPhone: read("contactPhone"),
      portfolioUrl: read("portfolioUrl") || undefined,
    }

    const nextErrors = validate(input)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setLoading(true)
    const result = await createSellerApplication(input)
    setLoading(false)

    if (result.error) {
      toast.error(result.error)
      // Already applied (e.g. in another tab): reload to show the current status.
      if (result.error.includes("already")) router.refresh()
      return
    }
    toast.success("Application submitted! It is now pending review.")
    // Re-renders the page on the server, which now finds the application and shows the Pending view.
    router.refresh()
  }

  return (
    <form
      aria-label="Seller application"
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-2xl border border-brand-border bg-white p-6 shadow-[0_24px_48px_-24px_rgb(16_37_53/0.28)] sm:p-8"
    >
      <Field id="storeName" label="Store name" error={errors.storeName}>
        <Input
          id="storeName"
          name="storeName"
          placeholder="Enter your store name"
          autoComplete="organization"
          aria-invalid={errors.storeName ? true : undefined}
          aria-describedby={errors.storeName ? "storeName-error" : undefined}
          className={controlClass}
        />
      </Field>

      <Field
        id="storeDescription"
        label="Store description"
        error={errors.storeDescription}
      >
        <Textarea
          id="storeDescription"
          name="storeDescription"
          rows={4}
          placeholder="Tell us about your store, what you create and sell..."
          aria-invalid={errors.storeDescription ? true : undefined}
          aria-describedby={
            errors.storeDescription ? "storeDescription-error" : undefined
          }
          className={`${controlClass} h-auto min-h-28 py-3`}
        />
      </Field>

      <Field
        id="contactEmail"
        label="Contact email"
        error={errors.contactEmail}
      >
        <Input
          id="contactEmail"
          name="contactEmail"
          type="email"
          defaultValue={defaultEmail}
          autoComplete="email"
          aria-invalid={errors.contactEmail ? true : undefined}
          aria-describedby={
            errors.contactEmail ? "contactEmail-error" : undefined
          }
          className={controlClass}
        />
      </Field>

      <Field
        id="contactPhone"
        label="Contact phone"
        error={errors.contactPhone}
      >
        <Input
          id="contactPhone"
          name="contactPhone"
          type="tel"
          placeholder="Enter your phone number"
          autoComplete="tel"
          aria-invalid={errors.contactPhone ? true : undefined}
          aria-describedby={
            errors.contactPhone ? "contactPhone-error" : undefined
          }
          className={controlClass}
        />
      </Field>

      <Field
        id="portfolioUrl"
        label="Portfolio URL (optional)"
        error={errors.portfolioUrl}
      >
        <Input
          id="portfolioUrl"
          name="portfolioUrl"
          type="url"
          placeholder="https://your-portfolio.com"
          autoComplete="url"
          aria-invalid={errors.portfolioUrl ? true : undefined}
          aria-describedby={
            errors.portfolioUrl ? "portfolioUrl-error" : undefined
          }
          className={controlClass}
        />
      </Field>

      <button
        type="submit"
        disabled={loading}
        aria-busy={loading}
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand-teal text-base font-semibold text-white transition-colors duration-150 outline-none hover:bg-brand-teal-hover focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 active:bg-brand-teal-active disabled:opacity-80"
      >
        {loading && (
          <Loader2Icon
            aria-hidden="true"
            className="size-5 animate-spin motion-reduce:animate-none"
          />
        )}
        {loading ? "Submitting…" : "Submit application"}
      </button>
    </form>
  )
}
