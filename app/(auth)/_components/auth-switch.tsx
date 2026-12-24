import Link from "next/link"

type AuthSwitchProps = {
  prompt: string
  linkLabel: string
  href: string
}

/** Footer line that moves between Login and Register, e.g. "New to PixelMart? Create an account". */
export function AuthSwitch({ prompt, linkLabel, href }: AuthSwitchProps) {
  return (
    <p className="mt-6 text-center text-base text-muted-foreground">
      {prompt}{" "}
      <Link
        href={href}
        className="rounded-sm font-semibold text-primary transition-colors duration-150 outline-none hover:text-primary-hover hover:underline hover:underline-offset-4 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
      >
        {linkLabel}
      </Link>
    </p>
  )
}
