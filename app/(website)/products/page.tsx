import type { Metadata } from "next"

import { PlaceholderPage } from "@/components/shared/placeholder-page"

export const metadata: Metadata = { title: "Explore Products" }

export default function ProductsPage() {
  return (
    <PlaceholderPage
      title="Explore Products"
      description="Product browsing is coming soon."
    />
  )
}
