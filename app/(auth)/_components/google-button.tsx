import { PressScale } from "@/components/shared/press-scale"
import { Button } from "@/components/ui/button"

/** Google "G" mark in its brand colours. */
function GoogleMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className="size-5"
      focusable="false"
    >
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59A14.5 14.5 0 0 1 9.5 24c0-1.59.28-3.14.76-4.59l-7.98-6.19A23.99 23.99 0 0 0 0 24c0 3.77.9 7.35 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  )
}

/** "Continue with Google" button. The page passes the Better Auth social sign-in as `onClick`. */
export function GoogleButton({
  onClick,
  disabled,
}: {
  onClick?: () => void
  disabled?: boolean
}) {
  return (
    <PressScale>
      <Button
        type="button"
        variant="outline"
        onClick={onClick}
        disabled={disabled}
        // `dark:` classes pin the light look while dark mode is not implemented (next-themes
        // adds `.dark` for dark-OS visitors and shadcn's outline variant would restyle it).
        className="h-12 w-full gap-3 rounded-lg border-brand-steel/35 bg-white text-base font-semibold text-brand-midnight transition-colors duration-150 hover:border-brand-teal/60 hover:bg-brand-porcelain hover:text-brand-midnight focus-visible:border-brand-teal focus-visible:ring-brand-teal/25 dark:border-brand-steel/35 dark:bg-white dark:hover:border-brand-teal/60 dark:hover:bg-brand-porcelain"
      >
        <GoogleMark />
        Continue with Google
      </Button>
    </PressScale>
  )
}
