import { Check, CircleCheck, RefreshCw, SlidersHorizontal } from "lucide-react"
import { BookCallLink } from "@/components/book-call-link"
import { cardBase } from "@/components/card"
import { ResultsGuarantee } from "@/components/results-guarantee"
import { Reveal } from "@/components/reveal"
import { Section } from "@/components/section"
import { SectionHeading } from "@/components/section-heading"
import { formatUsd, site } from "@/config/site"
import { cn } from "@/lib/utils"

export function PricingSection() {
  const { plan, included } = site.pricing

  return (
    <Section id="pricing" labelledBy="pricing-heading">
      <SectionHeading
        id="pricing-heading"
        eyebrow="Pricing"
        title="One flat monthly rate"
        description={`No setup fee. Start with ${site.initialTermDays} days, then go month-to-month.`}
      />

      {/* One plan: a single full-width card (same width as the boxes below) with a gradient
          hairline border and soft blue glow. Two columns from md up, stacked on phones. */}
      <Reveal className="mx-auto mt-12 max-w-4xl md:mt-16">
        <div className="rounded-2xl bg-gradient-to-b from-blue-500 via-sky-400/50 to-blue-600/20 p-px shadow-[0_24px_64px_-24px_rgb(37_99_235/0.55)] dark:from-blue-400 dark:via-sky-300/40 dark:to-blue-500/20 dark:shadow-[0_24px_72px_-20px_rgb(59_130_246/0.45)]">
          <div className="relative overflow-hidden rounded-[calc(1rem-1px)] bg-white p-8 md:p-10 dark:bg-gray-900">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-[radial-gradient(ellipse_60%_100%_at_50%_0%,rgb(37_99_235/0.10),transparent)] dark:bg-[radial-gradient(ellipse_60%_100%_at_50%_0%,rgb(59_130_246/0.18),transparent)]"
            />
            <div className="relative grid gap-8 md:grid-cols-2 md:gap-0">
              <div className="md:pr-10">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{plan.name}</h3>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{plan.note}</p>
                <p className="mt-8 flex items-baseline gap-1.5">
                  <span className="text-5xl font-semibold tracking-tight text-gray-900 tabular-nums dark:text-white">
                    {formatUsd(plan.monthlyPrice)}
                  </span>
                  <span className="text-base text-gray-600 dark:text-gray-400">/month</span>
                </p>
                <p className="mt-6 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                  {plan.terms}
                </p>
              </div>
              <ul className="space-y-3 border-t border-black/[0.06] pt-8 md:border-t-0 md:border-l md:pt-0 md:pl-10 dark:border-white/[0.07]">
                {included.map((feature) => (
                  <li
                    key={feature}
                    className="flex gap-2.5 text-sm leading-relaxed text-gray-700 dark:text-gray-300"
                  >
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal className="mx-auto mt-6 max-w-4xl">
        <ResultsGuarantee />
      </Reveal>

      <Reveal className="mx-auto mt-6 max-w-4xl">
        <div className={cn(cardBase, "flex gap-4 p-6 md:p-7")}>
          <SlidersHorizontal
            aria-hidden="true"
            className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400"
          />
          <div>
            <h3 className="font-medium text-gray-900 dark:text-white">Tailored plans</h3>
            <p className="mt-1 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
              {site.pricing.tailoredNote}
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal className="mx-auto mt-6 max-w-4xl">
        <div className="rounded-2xl border border-blue-600/15 bg-blue-50/60 p-8 dark:border-blue-400/15 dark:bg-blue-500/[0.07]">
          <h3 id="qualified-call" className="text-lg font-semibold text-gray-900 dark:text-white">
            What counts as a qualified call
          </h3>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
            Every call we book is aimed at all of these:
          </p>
          <ul className="mt-5 grid gap-3 md:grid-cols-2 md:gap-x-8">
            {site.qualifiedCall.map((rule) => (
              <li
                key={rule}
                className="flex gap-3 text-sm leading-relaxed text-gray-700 dark:text-gray-300"
              >
                <CircleCheck
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400"
                />
                {rule}
              </li>
            ))}
          </ul>
          <p className="mt-6 flex gap-2.5 border-t border-blue-600/10 pt-6 text-sm font-medium text-gray-900 dark:border-blue-400/10 dark:text-white">
            <RefreshCw
              aria-hidden="true"
              className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400"
            />
            <span>
              If a call misses any of these, or you flag it as a bad fit within{" "}
              {site.badFitWindowHours} hours, we replace it at no extra cost.
            </span>
          </p>
          <p className="mt-3 text-sm text-gray-700 dark:text-gray-300">
            The full definition and bad-fit criteria go in your agreement, in writing, before
            anything launches.
          </p>
        </div>
      </Reveal>

      <div className="mt-12 text-center">
        <BookCallLink />
      </div>
    </Section>
  )
}
