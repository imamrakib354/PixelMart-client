import { AuthDivider } from "../../_components/auth-divider"
import { AuthField } from "../../_components/auth-field"
import { AuthForm } from "../../_components/auth-form"
import { AuthSubmitButton } from "../../_components/auth-submit-button"
import { AuthSwitch } from "../../_components/auth-switch"
import { GoogleButton } from "../../_components/google-button"
import { PasswordField } from "../../_components/password-field"

/** Login card body: Google button, email/password form and the link to Register. UI only. */
export function LoginForm() {
  return (
    <div className="mt-7">
      <GoogleButton />
      <AuthDivider />
      <AuthForm label="Sign in">
        <AuthField
          id="login-email"
          name="email"
          type="email"
          label="Email"
          placeholder="Enter your email"
          autoComplete="email"
        />
        <PasswordField
          id="login-password"
          name="password"
          label="Password"
          placeholder="Enter your password"
          autoComplete="current-password"
        />
        <AuthSubmitButton>Sign in</AuthSubmitButton>
      </AuthForm>
      <AuthSwitch
        prompt="New to PixelMart?"
        linkLabel="Create an account"
        href="/register"
      />
    </div>
  )
}
