import Link from "next/link"
import { MinusIcon, PlusIcon } from "lucide-react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { helpTopics } from "@/lib/data/help"
import { cn } from "@/lib/utils"

/** Topics on the left, their questions on the right. The topic comes from `?topic=`. */
export function CommonQuestions({ topicId }: { topicId?: string | string[] }) {
  const selected =
    helpTopics.find((topic) => topic.id === topicId) ?? helpTopics[0]

  return (
    <section
      id="questions"
      aria-labelledby="questions-heading"
      className="scroll-mt-[76px] bg-section"
    >
      <div className="mx-auto grid w-full max-w-[1264px] gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-16 lg:px-8 lg:py-20">
        <div>
          <h2
            id="questions-heading"
            className="font-display text-3xl font-extrabold tracking-tight text-foreground lg:text-4xl"
          >
            Common questions
          </h2>
          <p className="mt-2 text-muted-foreground">
            Choose a topic to read the answers.
          </p>

          <nav aria-label="Help topics" className="mt-6">
            <ul className="grid grid-cols-2 gap-1.5 lg:grid-cols-1">
              {helpTopics.map(({ id, label, Icon }) => (
                <li key={id}>
                  <Link
                    href={`/help?topic=${id}`}
                    scroll={false}
                    aria-current={id === selected.id ? "page" : undefined}
                    className={cn(
                      "flex h-12 items-center gap-3 rounded-xl px-4 font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      id === selected.id
                        ? "bg-accent text-accent-foreground"
                        : "text-muted-foreground hover:bg-hover hover:text-foreground"
                    )}
                  >
                    <Icon aria-hidden="true" className="size-5 shrink-0" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* A new key per topic opens its first question again. */}
        <Accordion
          key={selected.id}
          defaultValue={[selected.questions[0].question]}
          className="self-start border-y border-border"
        >
          {selected.questions.map(({ question, answer }) => (
            <AccordionItem
              key={question}
              value={question}
              className="border-border"
            >
              <AccordionTrigger className="items-center gap-4 px-1 py-5 font-display text-lg font-bold text-foreground hover:text-primary-hover hover:no-underline focus-visible:border-primary focus-visible:ring-ring/30 aria-expanded:pb-2.5 **:data-[slot=accordion-trigger-icon]:hidden">
                {question}
                <PlusIcon
                  aria-hidden="true"
                  className="size-5 shrink-0 text-primary group-aria-expanded/accordion-trigger:hidden"
                />
                <MinusIcon
                  aria-hidden="true"
                  className="hidden size-5 shrink-0 text-primary group-aria-expanded/accordion-trigger:block"
                />
              </AccordionTrigger>
              <AccordionContent className="max-w-[68ch] px-1 pb-6 text-base text-muted-foreground">
                {answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
