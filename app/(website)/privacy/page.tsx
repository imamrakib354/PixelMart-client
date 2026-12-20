import type { Metadata } from "next"

import { PlaceholderPage } from "../_components/placeholder-page"

export const metadata: Metadata = { title: "Privacy Policy" }

export default function PrivacyPage() {
  return (
    <PlaceholderPage
      title="Privacy Policy"
      description="The privacy policy is coming soon."
    />
  )
}
