"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  FileTextIcon,
  LoaderCircleIcon,
  SearchIcon,
  SparklesIcon,
} from "lucide-react"

import { askSupport } from "@/lib/actions/ai"

const example = "I just paid. When can I download my files?"

const sources = [
  { label: "Payment confirmation", topic: "buying" },
  { label: "Finding your downloads", topic: "downloads" },
]

/**
 * The question box and the answer card under it. The card shows an example until a question is
 * sent; then it shows the conversation, newest first because the question box is above it.
 * The conversation lives only in this component: leaving the page or Clear removes it.
 */
export function AskForm({
  artwork,
  children,
}: {
  artwork: React.ReactNode
  /** Title and subtitle above the question box. */
  children: React.ReactNode
}) {
  const [chat, setChat] = useState<{ question: string; answer: string }[]>([])
  /** The question that is waiting for its answer ("" = none). */
  const [pending, setPending] = useState("")
  const [error, setError] = useState("")
  const isExample = chat.length === 0 && !pending && !error

  async function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const question = String(new FormData(form).get("question")).trim()
    if (!question || pending) return

    setError("")
    setPending(question)
    const result = await askSupport(question).catch(() => ({
      error: "Could not reach the server. Please try again.",
    }))
    setPending("")
    if (result.error !== undefined) {
      // The question stays in the box, so it can be corrected or sent again.
      setError(result.error)
      return
    }
    setChat((current) => [{ question, answer: result.answer }, ...current])
    form.reset()
  }

  function handleClear() {
    setChat([])
    setError("")
  }

  return (
    <div className="mx-auto w-full max-w-[1264px] px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col-reverse gap-6 pt-8 pb-10 lg:grid lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:items-center lg:gap-10 lg:pt-10 lg:pb-8">
        <div className="max-lg:text-center">
          {children}

          <form
            onSubmit={handleSubmit}
            className="mt-8 flex flex-col gap-2 rounded-[28px] bg-white p-2.5 shadow-[0_0_0_2px_var(--brand-turquoise),0_0_44px_rgb(84_225_208/0.4)] focus-within:shadow-[0_0_0_4px_var(--brand-turquoise),0_0_54px_rgb(84_225_208/0.55)] sm:flex-row sm:items-center sm:rounded-full"
          >
            <label className="flex h-14 min-w-0 items-center gap-3.5 pl-4 sm:flex-1 sm:pl-5">
              <span className="sr-only">Your question</span>
              <SearchIcon
                aria-hidden="true"
                className="size-6 shrink-0 text-brand-midnight"
              />
              <input
                name="question"
                required
                maxLength={300}
                autoComplete="off"
                placeholder={example}
                className="h-full w-full min-w-0 bg-transparent text-base text-ellipsis text-brand-midnight outline-none placeholder:text-brand-steel sm:text-lg"
              />
            </label>
            <button
              type="submit"
              disabled={pending !== ""}
              className="inline-flex h-14 shrink-0 items-center justify-center gap-2.5 rounded-[20px] bg-brand-teal px-7 text-lg font-semibold text-white transition-colors outline-none hover:bg-brand-teal-hover focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 active:bg-brand-teal-active disabled:opacity-80 sm:rounded-full"
            >
              {pending ? (
                <LoaderCircleIcon
                  aria-hidden="true"
                  className="size-5 animate-spin motion-reduce:animate-none"
                />
              ) : (
                <SparklesIcon aria-hidden="true" className="size-5" />
              )}
              Ask AI
            </button>
          </form>
        </div>

        {artwork}
      </div>

      <div
        aria-live="polite"
        className="rounded-3xl border-[1.5px] border-brand-teal bg-white p-6 shadow-[0_24px_44px_-24px_rgb(16_37_53/0.45)] sm:px-10 sm:py-7"
      >
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-brand-steel">
          <Image
            src="/assets/pixelmart-footer-mark.svg"
            alt=""
            width={32}
            height={33}
            unoptimized
          />
          <span className="border-l border-brand-teal/40 pl-4 font-display text-xl font-bold text-brand-midnight">
            PixelMart AI
          </span>
          {isExample && (
            <span className="min-w-0 break-words max-sm:w-full">
              Example: {example}
            </span>
          )}
          {chat.length > 0 && !pending && (
            <button
              type="button"
              onClick={handleClear}
              className="ml-auto rounded-sm font-semibold text-brand-teal outline-none hover:underline hover:underline-offset-4 focus-visible:ring-2 focus-visible:ring-brand-teal"
            >
              Clear conversation
            </button>
          )}
        </p>

        {isExample && (
          <p className="mt-3 text-lg text-pretty text-brand-midnight">
            Once your payment is confirmed, open My Purchases in your dashboard
            and select Download next to the product.
          </p>
        )}
        {pending && (
          <div className="mt-4">
            <p className="font-semibold break-words text-brand-teal">
              {pending}
            </p>
            <p className="mt-1.5 text-lg text-brand-steel">
              Finding your answer…
            </p>
          </div>
        )}
        {error && <p className="mt-4 text-lg text-brand-midnight">{error}</p>}
        {chat.length > 0 && (
          <ul className="mt-4 space-y-5">
            {chat.map((item, index) => (
              // Older answers keep their number when a new one is added on top.
              <li key={chat.length - index}>
                <p className="font-semibold break-words text-brand-teal">
                  {item.question}
                </p>
                <p className="mt-1.5 text-lg break-words whitespace-pre-line text-brand-midnight">
                  {item.answer}
                </p>
              </li>
            ))}
          </ul>
        )}

        {isExample ? (
          <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-3 border-t border-brand-border pt-4">
            {sources.map(({ label, topic }) => (
              <li key={topic}>
                <Link
                  href={`/help?topic=${topic}#questions`}
                  className="inline-flex items-center gap-2.5 rounded-sm font-semibold text-brand-teal outline-none hover:underline hover:underline-offset-4 focus-visible:ring-2 focus-visible:ring-brand-teal"
                >
                  <FileTextIcon aria-hidden="true" className="size-5" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-5 border-t border-brand-border pt-4 text-sm text-brand-steel">
            AI answers can be wrong. Do not share personal, payment or password
            information here.
          </p>
        )}
      </div>
    </div>
  )
}
