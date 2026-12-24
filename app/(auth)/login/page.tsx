import type { Metadata } from "next"

import { AuthLayout } from "../_components/auth-layout"
import { LoginForm } from "./_components/login-form"

export const metadata: Metadata = { title: "Login" }

/** `/login`: UI only. Better Auth and Google OAuth are connected in a later task. */
export default function LoginPage() {
  return (
    <AuthLayout
      background="bg-[url(/assets/auth-login-background.webp)] dark:bg-[url(/assets/auth-login-background-dark.webp)]"
      title="Welcome back"
      description="Sign in to access your purchases and downloads."
    >
      <LoginForm />
    </AuthLayout>
  )
}
