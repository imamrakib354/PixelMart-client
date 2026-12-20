import { PressScale } from "@/components/shared/press-scale"
import { Button } from "@/components/ui/button"

/** Full-width solid teal submit button with press feedback. */
export function AuthSubmitButton({ children }: { children: React.ReactNode }) {
  return (
    <PressScale className="pt-2">
      <Button
        type="submit"
        className="h-12 w-full rounded-lg bg-brand-teal text-base font-semibold text-white transition-colors duration-150 hover:bg-brand-teal-hover focus-visible:border-brand-teal-hover focus-visible:ring-brand-teal/30 active:bg-brand-teal-active"
      >
        {children}
      </Button>
    </PressScale>
  )
}
