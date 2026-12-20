import type { Metadata } from "next"

import { PlaceholderPage } from "../_components/placeholder-page"

export const metadata: Metadata = { title: "Contact" }

export default function ContactPage() {
  return (
    <PlaceholderPage
      title="Contact"
      description="Contact details are coming soon."
    />
  )
}
