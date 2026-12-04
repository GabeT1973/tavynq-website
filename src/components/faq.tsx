import { useState, type ReactNode } from "react"
import { Link } from "react-router-dom"
import { ChevronDown } from "lucide-react"
import { cardBase } from "@/components/card"
import { Section } from "@/components/section"
import { SectionHeading } from "@/components/section-heading"
import { site } from "@/config/site"
import { cn } from "@/lib/utils"

const linkClasses =
  "text-blue-600 underline underline-offset-2 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300"

const faqs: { question: string; answer: ReactNode }[] = [
  {
    question: "How do you find businesses with a reason to talk?",
    answer: (
      <>
        Public records and public signals only. For{" "}
        <Link to={site.niches.msp.path} className={linkClasses}>
          MSPs
        </Link>
        : new offices, hiring, compliance pressure, and businesses outgrowing their IT. For{" "}
        <Link to={site.niches.security.path} className={linkClasses}>
          security integrators
        </Link>
        : new commercial construction, tenant build-outs and move-ins, and businesses expanding
        or adding locations. We never scan, probe, or test anyone's systems.
      </>
    ),
  },
  {
    question: "Do you work with both MSPs and security integrators?",
    answer:
      "Yes. Same service, same price, same process. The only differences are the signals we look for and the businesses we email, which we set up around your services and your metro.",
  },
  {
    question: "Do you email from my domain?",
    answer:
      "No. We send from separate domains and inboxes we set up and warm up for you, so your main domain's reputation stays separate from your outreach. You approve every message before it's sent, and if you leave, the domains are yours.",
  },
  {
    question: "What's in the Meeting Brief?",
    answer:
      "A one-page summary you get before every call: company size, the signal that triggered our outreach, relevant public details about the business, their exact reply, and suggested opening questions.",
  },
  {
    question: "What counts as a qualified call?",
    answer: (
      <>
        A business that fits the ideal client profile we agree on in writing, a
        decision-maker on the call (or one they bring), a call they booked themselves, and
        they actually show up. See the{" "}
        <a href="#qualified-call" className={linkClasses}>
          full checklist
        </a>
        .
      </>
    ),
  },
  {
    question: "What happens if a call is a bad fit?",
    answer: `You have ${site.badFitWindowHours} hours after the call to flag it as a bad fit against our written criteria. We replace flagged calls and no-shows at no extra cost, and use the feedback to tighten targeting.`,
  },
  {
    question: "Do you work with my competitors?",
    answer: `No. ${site.exclusivity}`,
  },
  {
    question: "How long until calls start?",
    answer:
      "We plan for week 4. Week 1 is setup: sending domains, inboxes, and your target list. In weeks 2-3, the inboxes warm up while we write and approve your emails together. From week 4, campaigns go live and we work to book qualified calls on your calendar. How quickly calls follow depends on your market.",
  },
  {
    question: "Is there a contract?",
    answer: `A short one. There's a ${site.initialTermDays}-day initial term, then it's month-to-month and either side can cancel with ${site.cancellationNoticeDays} days' written notice. There's no setup fee, and sending domains and inboxes are included in your monthly rate.`,
  },
  {
    question: `Why a ${site.initialTermDays}-day initial term?`,
    answer:
      "The first few weeks are setup: sending domains, inboxes, and warmup, with campaigns going live from week 4. Ninety days gives your campaign about two months of live sending, which is enough time to judge it fairly.",
  },
  {
    question: "Will anyone cold call prospects in my name?",
    answer:
      "Never. It's email only, no cold callers. The only calls on your calendar are ones prospects booked themselves after replying.",
  },
]

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <Section id="faq" labelledBy="faq-heading">
      <SectionHeading
        id="faq-heading"
        eyebrow="FAQ"
        title="Questions, answered"
        description="What owners usually ask before booking a call."
      />
      <div className="mx-auto mt-12 max-w-3xl space-y-3 md:mt-16">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index

          return (
            <div
              key={faq.question}
              className={cn(
                cardBase,
                "transition-[border-color,box-shadow] duration-300 motion-reduce:transition-none",
                isOpen && "border-blue-600/20 dark:border-blue-400/20",
              )}
            >
              <h3>
                <button
                  type="button"
                  id={`faq-question-${index}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="group flex w-full items-center justify-between gap-4 rounded-2xl px-6 py-5 text-left text-base font-medium text-gray-900 transition-colors hover:text-blue-600 dark:text-white dark:hover:text-blue-400"
                >
                  {faq.question}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
                      isOpen
                        ? "rotate-180 border-blue-600/30 bg-blue-600/10 dark:border-blue-400/30 dark:bg-blue-400/10"
                        : "border-black/10 dark:border-white/10",
                    )}
                  >
                    <ChevronDown className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  </span>
                </button>
              </h3>
              <div
                id={`faq-answer-${index}`}
                role="region"
                aria-labelledby={`faq-question-${index}`}
                className={cn(
                  "grid transition-[grid-template-rows] duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                )}
              >
                <div
                  className={cn(
                    "overflow-hidden transition-[opacity,visibility] duration-300 motion-reduce:transition-none",
                    isOpen ? "visible opacity-100" : "invisible opacity-0",
                  )}
                >
                  <p className="px-6 pb-6 leading-relaxed text-gray-600 dark:text-gray-300">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
