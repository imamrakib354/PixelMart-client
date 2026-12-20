import type { Metadata } from "next"

import { PlaceholderPage } from "@/components/shared/placeholder-page"

export const metadata: Metadata = { title: "Register" }

export default function RegisterPage() {
  return (
    <PlaceholderPage
      title="Register"
      description="Registration is coming soon."
    />
  )
}
