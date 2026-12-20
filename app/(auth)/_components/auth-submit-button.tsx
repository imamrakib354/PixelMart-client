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
        className="h-12 w-full gap-2 rounded-lg bg-brand-teal text-base font-semibold text-white transition-colors duration-150 hover:bg-brand-teal-hover focus-visible:border-brand-teal-hover focus-visible:ring-brand-teal/30 active:bg-brand-teal-active disabled:opacity-80"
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
