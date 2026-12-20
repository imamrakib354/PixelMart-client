import { PublicShell } from "@/components/shared/public-shell"

/** Public shell: navbar, page content, footer (pinned to the bottom on short pages). */
export default function WebsiteLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <PublicShell>{children}</PublicShell>
}
