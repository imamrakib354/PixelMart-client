import { PublicShell } from "@/components/shared/public-shell"

/** Auth pages reuse the public navbar and footer; each page supplies its own background. */
export default function AuthRouteLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <PublicShell>{children}</PublicShell>
}
