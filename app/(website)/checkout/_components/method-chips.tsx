/** The ways a buyer can pay inside a gateway. */
export function MethodChips({ methods }: { methods: string[] }) {
  return (
    <ul aria-label="Accepted methods" className="flex flex-wrap gap-2">
      {methods.map((method) => (
        <li
          key={method}
          className="rounded-lg border border-border bg-card px-3 py-1.5 text-sm font-semibold text-foreground"
        >
          {method}
        </li>
      ))}
    </ul>
  )
}
