const tones = {
  green: "bg-success-surface text-success",
  red: "bg-destructive-surface text-destructive-strong",
  amber: "bg-warning-surface text-warning-strong",
  neutral: "bg-accent text-foreground",
  slate: "bg-neutral-surface text-neutral",
} as const

/** Small rounded label for roles and statuses. */
export function StatusPill({
  tone,
  children,
}: {
  tone: keyof typeof tones
  children: React.ReactNode
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold pixel-cut ${tones[tone]}`}
    >
      {children}
    </span>
  )
}
