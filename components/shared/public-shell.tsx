import { Footer } from "@/components/shared/footer"
import { MotionProvider } from "@/components/shared/motion-provider"
import { Navbar } from "@/components/shared/navbar"

/**
 * Public page chrome shared by the `(website)` and `(auth)` route groups: motion provider,
 * skip link, navbar, main landmark and footer (pinned to the bottom on short pages).
 */
export function PublicShell({ children }: { children: React.ReactNode }) {
  return (
    <MotionProvider>
      {/* Entrance animations start hidden; without JavaScript they would never reveal. */}
      <noscript>
        <style>
          {"[data-reveal]{opacity:1!important;transform:none!important}"}
        </style>
      </noscript>
      <div className="flex min-h-dvh flex-col bg-background text-foreground">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:font-semibold focus:text-primary-foreground focus:ring-2 focus:ring-brand-turquoise focus:ring-offset-2 focus:outline-none"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" className="w-full flex-1">
          {children}
        </main>
        <Footer />
      </div>
    </MotionProvider>
  )
}
