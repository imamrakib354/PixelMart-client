"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "react-toastify"

import { AuthDivider } from "../../_components/auth-divider"
import { AuthField } from "../../_components/auth-field"
import { AuthSubmitButton } from "../../_components/auth-submit-button"
import { AuthSwitch } from "../../_components/auth-switch"
import { GoogleButton } from "../../_components/google-button"
import { PasswordField } from "../../_components/password-field"
import { getRedirectPath } from "../../_lib/get-redirect-path"
import { authClient } from "@/lib/auth-client"
import { getEmailError } from "@/lib/validation"

type LoginErrors = { email?: string; password?: string }

/** Login card body: Google button, email/password form (Better Auth) and the link to Register. */
export function LoginForm() {
  const router = useRouter()
  const [errors, setErrors] = useState<LoginErrors>({})
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const email = String(form.get("email") ?? "").trim()
    const password = String(form.get("password") ?? "")

    const nextErrors: LoginErrors = {}
    const emailError = getEmailError(email)
    if (emailError) nextErrors.email = emailError
    if (!password) nextErrors.password = "Password is required."
    setErrors(nextErrors)
    if (nextErrors.email || nextErrors.password) return

    setLoading(true)
    try {
      const { error } = await authClient.signIn.email({ email, password })
      if (error) {
        toast.error(error.message || "Invalid email or password.")
        return
      }
      toast.success("Welcome back! You are signed in.")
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
        toast.error(error.message || "Google sign-in failed.")
        setLoading(false)
      }
    } catch {
      toast.error("Google sign-in failed. Please try again.")
      setLoading(false)
    }
  }

  return (
    <div className="mt-7">
      <GoogleButton onClick={handleGoogle} disabled={loading} />
      <AuthDivider />
      <form
        aria-label="Sign in"
        onSubmit={handleSubmit}
        noValidate
        className="space-y-4"
      >
        <AuthField
          id="login-email"
          name="email"
          type="email"
          label="Email"
          placeholder="Enter your email"
          autoComplete="email"
          error={errors.email}
          required={false}
        />
        <PasswordField
          id="login-password"
          name="password"
          label="Password"
          placeholder="Enter your password"
          autoComplete="current-password"
          error={errors.password}
          required={false}
        />
        <AuthSubmitButton loading={loading} loadingLabel="Signing in…">
          Sign in
        </AuthSubmitButton>
      </form>
      <AuthSwitch
        prompt="New to PixelMart?"
        linkLabel="Create an account"
        href="/register"
      />
    </div>
  )
}
