import type { Metadata } from "next"

import { PlaceholderPage } from "../_components/placeholder-page"

export const metadata: Metadata = { title: "Terms & Conditions" }

export default function TermsPage() {
  return (
    <PlaceholderPage
      title="Terms & Conditions"
      description="The terms and conditions are coming soon."
    />
  )
}
