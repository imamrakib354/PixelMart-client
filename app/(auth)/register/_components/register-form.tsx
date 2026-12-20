import { AuthDivider } from "../../_components/auth-divider"
import { AuthField } from "../../_components/auth-field"
import { AuthForm } from "../../_components/auth-form"
import { AuthSubmitButton } from "../../_components/auth-submit-button"
import { AuthSwitch } from "../../_components/auth-switch"
import { GoogleButton } from "../../_components/google-button"
import { PasswordField } from "../../_components/password-field"

/** Register card body: Google button, account form and the link to Login. UI only. */
export function RegisterForm() {
  return (
    <div className="mt-6">
      <GoogleButton />
      <AuthDivider />
      <AuthForm label="Create account">
        <AuthField
          id="register-name"
          name="name"
          label="Full name"
          placeholder="Enter your full name"
          autoComplete="name"
        />
        <AuthField
          id="register-email"
          name="email"
          type="email"
          label="Email"
          placeholder="Enter your email"
          autoComplete="email"
        />
        <PasswordField
          id="register-password"
          name="password"
          label="Password"
          placeholder="Create a password"
          autoComplete="new-password"
        />
        <PasswordField
          id="register-confirm-password"
          name="confirmPassword"
          label="Confirm password"
          placeholder="Confirm your password"
          autoComplete="new-password"
        />
        <AuthSubmitButton>Create account</AuthSubmitButton>
      </AuthForm>
      <AuthSwitch
        prompt="Already have an account?"
        linkLabel="Sign in"
        href="/login"
      />
    </div>
  )
}
