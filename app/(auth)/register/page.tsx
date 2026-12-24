import type { Metadata } from "next"

import { AuthLayout } from "../_components/auth-layout"
import { RegisterForm } from "./_components/register-form"

export const metadata: Metadata = { title: "Register" }

/** `/register`: UI only. Better Auth and Google OAuth are connected in a later task. */
export default function RegisterPage() {
  return (
    <AuthLayout
      background="bg-[url(/assets/auth-register-background.webp)] dark:bg-[url(/assets/auth-register-background-dark.webp)]"
      title="Create your account"
      description="Discover and build with premium digital assets."
      size="lg"
    >
      <RegisterForm />
    </AuthLayout>
  )
}
