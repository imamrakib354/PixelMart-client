import { cardClass } from "./dashboard-styles"
import { cn } from "@/lib/utils"

/** Shown in place of the list when the API cannot be read. */
export function LoadError({ message }: { message: string }) {
  return (
    <p role="alert" className={cn(cardClass, "p-6 text-destructive")}>
      {message}
    </p>
  )
}
