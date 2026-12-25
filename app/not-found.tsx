import type { Metadata } from "next"

import { NotFoundPage } from "@/components/shared/not-found-page"
import { PublicShell } from "@/components/shared/public-shell"

export const metadata: Metadata = { title: "Page not found" }

/** 404 for every unknown address. It is outside the website layout, so it adds the navbar itself. */
export default function NotFound() {
  return (
    <PublicShell>
      <NotFoundPage />
    </PublicShell>
  )
}
