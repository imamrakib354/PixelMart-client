"use client"

/**
 * Form shell for the auth pages. UI only: submitting is intercepted so that credentials are never
 * sent as a GET query string or reload the page.
 * TODO(auth): replace `onSubmit` with the Better Auth sign-in / sign-up handler.
 */
export function AuthForm({
  label,
  children,
}: {
  /** Accessible name, e.g. "Sign in". */
  label: string
  children: React.ReactNode
}) {
  return (
    <form
      aria-label={label}
      onSubmit={(event) => event.preventDefault()}
      className="space-y-4"
    >
      {children}
    </form>
  )
}
