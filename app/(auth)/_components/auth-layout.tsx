import Image from "next/image"

import { AuthCard } from "./auth-card"
import { BrandLogo } from "@/components/shared/brand-logo"
import { cn } from "@/lib/utils"

type AuthLayoutProps = {
  /** Public path of this page's WebP backdrop (decorative, no text). */
  background: string
  title: string
  description: string
  /** Card width: `md` for login, `lg` for the two-column register card with the photo preview. */
  size?: "md" | "lg"
  children: React.ReactNode
}

/**
 * Shared frame for Login and Register: pale backdrop with floating asset previews, a centred
 * white card, PixelMart logo, heading and description. Form content comes in as children.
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
    <section className="relative isolate flex items-center justify-center overflow-hidden bg-[#eaf6f8] px-4 py-10 sm:px-6 sm:py-14 lg:py-16">
      {/* Decorative backdrop. Cropped to the empty centre on phones, where it stays faint. */}
      <Image
        src={background}
        alt=""
        aria-hidden="true"
        fill
        preload
        sizes="100vw"
        className="-z-10 object-cover object-center opacity-60 sm:opacity-100"
      />

      <AuthCard
        className={cn(size === "lg" ? "max-w-[860px]" : "max-w-[480px]")}
      >
        <div className="flex justify-center">
          <BrandLogo />
        </div>
        <h1 className="mt-6 text-center font-display text-3xl font-extrabold tracking-tight text-brand-midnight sm:text-[34px]">
          {title}
        </h1>
        <p className="mt-2 text-center text-base text-brand-steel">
          {description}
        </p>
        {children}
      </AuthCard>
    </section>
  )
}
