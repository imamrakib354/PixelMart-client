import { Loader2Icon } from "lucide-react"

import { PressScale } from "@/components/shared/press-scale"
import { Button } from "@/components/ui/button"

type AuthSubmitButtonProps = {
  children: React.ReactNode
  /** Disables the button and shows a spinner with `loadingLabel`. */
  loading?: boolean
  loadingLabel?: string
}

/** Full-width solid teal submit button with press feedback and a loading state. */
export function AuthSubmitButton({
  children,
  loading = false,
  loadingLabel,
}: AuthSubmitButtonProps) {
  return (
    <PressScale className="pt-2">
      <Button
        type="submit"
        disabled={loading}
        aria-busy={loading}
        className="h-12 w-full gap-2 rounded-lg bg-primary text-base font-semibold text-primary-foreground transition-colors duration-150 hover:bg-primary-hover focus-visible:border-primary-hover focus-visible:ring-ring/30 active:bg-primary-active disabled:opacity-80"
      >
        {loading && (
          <Loader2Icon
            aria-hidden="true"
            className="size-5 animate-spin motion-reduce:animate-none"
          />
        )}
        {loading && loadingLabel ? loadingLabel : children}
      </Button>
    </PressScale>
  )
}
