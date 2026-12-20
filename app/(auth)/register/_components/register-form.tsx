"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { LockKeyholeIcon, MailIcon, UserRoundIcon } from "lucide-react"
import { toast } from "react-toastify"

import { useProfilePhoto } from "../_hooks/use-profile-photo"
import { ProfilePhotoField } from "./profile-photo-field"
import { ProfilePreview } from "./profile-preview"
import { AuthDivider } from "../../_components/auth-divider"
import { AuthField } from "../../_components/auth-field"
import { AuthSubmitButton } from "../../_components/auth-submit-button"
import { AuthSwitch } from "../../_components/auth-switch"
import { GoogleButton } from "../../_components/google-button"
import { PasswordField } from "../../_components/password-field"
import { getRedirectPath } from "../../_lib/get-redirect-path"
import { authClient } from "@/lib/auth-client"
import { getEmailError, getPasswordError } from "@/lib/validation"

type RegisterErrors = Partial<
  Record<"name" | "email" | "password" | "confirmPassword", string>
>

const fieldIds = {
  name: "register-name",
  email: "register-email",
  password: "register-password",
  confirmPassword: "register-confirm-password",
} as const

/** Register card body: Google button and the account form with photo preview (Better Auth). */
export function RegisterForm() {
  const router = useRouter()
  const photo = useProfilePhoto()
  const [errors, setErrors] = useState<RegisterErrors>({})
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get("name") ?? "").trim()
    const email = String(form.get("email") ?? "").trim()
    const password = String(form.get("password") ?? "")
    const confirmPassword = String(form.get("confirmPassword") ?? "")

    const nextErrors: RegisterErrors = {}
    if (!name) nextErrors.name = "Full name is required."
    const emailError = getEmailError(email)
    if (emailError) nextErrors.email = emailError
    const passwordError = password
      ? getPasswordError(password)
      : "Password is required."
    if (passwordError) nextErrors.password = passwordError
    if (!confirmPassword) {
      nextErrors.confirmPassword = "Please confirm your password."
    } else if (password !== confirmPassword) {
      nextErrors.confirmPassword = "Passwords do not match."
    }
    const photoError = photo.validate()

    setErrors(nextErrors)
    const firstInvalid = (
      Object.keys(fieldIds) as (keyof typeof fieldIds)[]
    ).find((key) => nextErrors[key])
    if (firstInvalid || photoError) {
      if (firstInvalid) document.getElementById(fieldIds[firstInvalid])?.focus()
      return
    }

    setLoading(true)
    try {
      // The photo is optional. A selected file is uploaded now (not earlier) and its ImgBB link is saved.
      let image: string | undefined
      if (photo.mode === "upload" && photo.file) {
        const upload = new FormData()
        upload.append("image", photo.file)
        const response = await fetch("/api/upload-image", {
          method: "POST",
          body: upload,
        })
        const result = await response.json().catch(() => null)
        if (!response.ok || !result?.url) {
          toast.error(result?.error ?? "Image upload failed. Please try again.")
          return
        }
        image = result.url
      } else if (photo.mode === "url" && photo.url.trim()) {
        image = photo.url.trim()
      }

      const { error } = await authClient.signUp.email({
        name,
        email,
        password,
        image,
      })
      if (error) {
        toast.error(error.message || "Could not create your account.")
        return
      }
      toast.success("Account created! Welcome to PixelMart.")
      // TODO(dashboard): redirect by role once the role dashboards exist. Home (or the ?redirect= page) for now.
      router.push(getRedirectPath())
      router.refresh()
    } catch {
      toast.error("Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  async function handleGoogle() {
    setLoading(true)
    try {
      // On success the browser leaves for Google and returns to the redirect page, signed in.
      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: getRedirectPath(),
      })
      if (error) {
        toast.error(error.message || "Google sign-up failed.")
        setLoading(false)
      }
    } catch {
      toast.error("Google sign-up failed. Please try again.")
      setLoading(false)
    }
  }

  return (
    <div className="mt-6">
      <div className="mx-auto max-w-[420px]">
        <GoogleButton onClick={handleGoogle} disabled={loading} />
        <AuthDivider label="or register with email" />
      </div>

      {/* Mobile: one column (preview sits under the photo field). Large screens: preview on the right. */}
      <form
        aria-label="Create account"
        onSubmit={handleSubmit}
        noValidate
        className="grid gap-y-4 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-x-8"
      >
        <div className="space-y-4 lg:col-start-1 lg:row-start-1">
          <AuthField
            id={fieldIds.name}
            name="name"
            label="Full name"
            placeholder="Enter your full name"
            autoComplete="name"
            icon={UserRoundIcon}
            error={errors.name}
          />
          <AuthField
            id={fieldIds.email}
            name="email"
            type="email"
            label="Email"
            placeholder="Enter your email"
            autoComplete="email"
            icon={MailIcon}
            error={errors.email}
          />
          <ProfilePhotoField photo={photo} />
        </div>

        <ProfilePreview
          photo={photo}
          className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start"
        />

        <div className="space-y-4 lg:col-start-1 lg:row-start-2">
          <PasswordField
            id={fieldIds.password}
            name="password"
            label="Password"
            placeholder="Create a password"
            autoComplete="new-password"
            icon={LockKeyholeIcon}
            error={errors.password}
          />
          <PasswordField
            id={fieldIds.confirmPassword}
            name="confirmPassword"
            label="Confirm password"
            placeholder="Confirm your password"
            autoComplete="new-password"
            icon={LockKeyholeIcon}
            error={errors.confirmPassword}
          />
          <AuthSubmitButton loading={loading} loadingLabel="Creating account…">
            Create account
          </AuthSubmitButton>
        </div>
      </form>

      <AuthSwitch
        prompt="Already have an account?"
        linkLabel="Sign in"
        href="/login"
      />
    </div>
  )
}
