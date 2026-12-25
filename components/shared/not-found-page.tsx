import Link from "next/link"
import { SearchXIcon } from "lucide-react"

import {
  primaryButton,
  secondaryButton,
  StatusPage,
} from "@/components/shared/status-page"

/** The 404 message: an unknown address, or a product or seller that does not exist. */
export function NotFoundPage() {
  return (
    <StatusPage
      icon={SearchXIcon}
      label="Error 404"
      title="Page not found"
      description="The page you are looking for does not exist or has been moved."
    >
      <Link href="/" className={primaryButton}>
        Back to home
      </Link>
      <Link href="/products" className={secondaryButton}>
        Explore products
      </Link>
    </StatusPage>
  )
}
