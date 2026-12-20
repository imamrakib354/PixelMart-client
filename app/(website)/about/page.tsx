import type { Metadata } from "next"

import { PlaceholderPage } from "../_components/placeholder-page"

export const metadata: Metadata = { title: "About" }

export default function AboutPage() {
  return (
    <PlaceholderPage
      title="About PixelMart"
      description="This page is coming soon."
    />
  )
}
