import { AuthCard } from "./auth-card"
import { BrandLogo } from "@/components/shared/brand-logo"
import { cn } from "@/lib/utils"

type AuthLayoutProps = {
  /** Classes with this page's decorative backdrop for the light and the dark theme. */
  background: string
  title: string
  description: string
  /** Card width: `md` for login, `lg` for the two-column register card with the photo preview. */
  size?: "md" | "lg"
  children: React.ReactNode
}

/**
 * Shared frame for Login and Register: backdrop with floating asset previews, a centred card, PixelMart logo, heading and description. Form content comes in as children.
 * Rendered between the public navbar and footer by the `(auth)` layout.
 */
export function AuthLayout({
  background,
  title,
  description,
  size = "md",
  children,
}: AuthLayoutProps) {
  return (
    <section className="relative isolate flex items-center justify-center overflow-hidden bg-[#eaf6f8] dark:bg-background px-4 py-10 sm:px-6 sm:py-14 lg:py-16">
      {/* Decorative backdrop. Cropped to the empty centre on phones, where it stays faint. */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 -z-10 bg-cover bg-center opacity-60 sm:opacity-100",
          background
        )}
      />

      <AuthCard
        className={cn(size === "lg" ? "max-w-[860px]" : "max-w-[480px]")}
      >
        <div className="flex justify-center">
          <BrandLogo />
        </div>
        <h1 className="mt-6 text-center font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-[34px]">
          {title}
        </h1>
        <p className="mt-2 text-center text-base text-muted-foreground">
          {description}
        </p>
        {children}
      </AuthCard>
    </section>
  )
}
