import type { Metadata } from "next"

import { CommonQuestions } from "./_components/common-questions"
import { HelpHero } from "./_components/help-hero"

export const metadata: Metadata = {
  title: "Help Center",
  description:
    "Answers about buying, downloading and selling digital products on PixelMart.",
}

/** Help Center (public): the question box, then common questions for the topic in the URL. */
export default async function HelpPage({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string | string[] }>
}) {
  const { topic } = await searchParams

  return (
    <>
      <HelpHero />
      <CommonQuestions topicId={topic} />
    </>
  )
}
