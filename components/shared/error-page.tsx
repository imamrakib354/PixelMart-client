"use client"

import { useEffect } from "react"
import Link from "next/link"
import { TriangleAlertIcon } from "lucide-react"

import {
  primaryButton,
  secondaryButton,
  StatusPage,
} from "@/components/shared/status-page"

/** Shown by every error.tsx when a page could not be loaded. "Try again" loads it once more. */
export function ErrorPage({
  error,
  retry,
}: {
  error: unknown
  retry: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <StatusPage
      icon={TriangleAlertIcon}
      label="Error"
      title="Something went wrong"
      description="We could not load this page. Please try again in a moment."
    >
      <button type="button" onClick={() => retry()} className={primaryButton}>
        Try again
      </button>
      <Link href="/" className={secondaryButton}>
        Back to home
      </Link>
    </StatusPage>
  )
}
