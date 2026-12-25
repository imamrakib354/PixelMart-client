import Link from "next/link"

import { PageHeader } from "./page-header"
import { Container } from "@/components/shared/container"

export type LegalSection = {
  /** Used in the link from the table of contents (`#id`). */
  id: string
  title: string
  paragraphs?: string[]
  points?: string[]
}

/** Privacy Policy and Terms: a table of contents (sticky on desktop) and the sections. */
export function LegalPage({
  title,
  intro,
  updated,
  sections,
}: {
  title: string
  intro: string
  updated: string
  sections: LegalSection[]
}) {
  return (
    <>
      <PageHeader title={title} intro={intro} />

      <div className="bg-section">
        <Container className="grid items-start gap-10 py-12 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-16 lg:py-16">
          <nav
            aria-labelledby="contents-heading"
            className="rounded-2xl border border-border bg-card p-5 lg:sticky lg:top-[100px]"
          >
            <h2
              id="contents-heading"
              className="font-display text-lg font-bold text-foreground"
            >
              On this page
            </h2>
            <ul className="mt-3 space-y-1">
              {sections.map(({ id, title }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="block rounded-lg px-3 py-2 text-base text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <article className="max-w-[760px] text-base leading-7 text-muted-foreground">
            <p className="font-semibold text-foreground">
              Last updated {updated}
            </p>
            <p className="mt-2">
              PixelMart is a student project. This text describes how the site
              works; it is a template and not legal advice.
            </p>

            {sections.map(({ id, title, paragraphs = [], points = [] }) => (
              <section
                key={id}
                id={id}
                aria-labelledby={`${id}-heading`}
                className="mt-10 scroll-mt-[100px]"
              >
                <h2
                  id={`${id}-heading`}
                  className="font-display text-2xl font-extrabold tracking-tight text-foreground"
                >
                  {title}
                </h2>
                {paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-3">
                    {paragraph}
                  </p>
                ))}
                {points.length > 0 && (
                  <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-primary">
                    {points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <p className="mt-10 border-t border-border pt-6">
              Questions about this page? Write to us through the{" "}
              <Link
                href="/contact"
                className="rounded-sm font-semibold text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
              >
                contact page
              </Link>
              .
            </p>
          </article>
        </Container>
      </div>
    </>
  )
}
