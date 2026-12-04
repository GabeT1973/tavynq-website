import type { MouseEvent } from "react"
import { Link } from "react-router-dom"
import {
  ArrowRight,
  BadgeDollarSign,
  Building2,
  CircleCheck,
  ClipboardCheck,
  DoorOpen,
  HardHat,
  MapPinPlus,
  MonitorCog,
  Users,
} from "lucide-react"
import { pillPrimary, pillSecondary } from "@/components/book-call-link"
import { cardBase, cardHover, iconChip } from "@/components/card"
import { FinalCta } from "@/components/final-cta"
import { Reveal } from "@/components/reveal"
import { Section } from "@/components/section"
import { SectionHeading } from "@/components/section-heading"
import { ResultsGuarantee } from "@/components/results-guarantee"
import { HeroSection } from "@/components/ui/hero-section-dark"
import { formatUsd, site, type NicheId } from "@/config/site"
import { scrollToId } from "@/lib/scroll"
import { usePageMeta } from "@/lib/use-page-meta"
import { cn } from "@/lib/utils"

const signalIcons = {
  office: Building2,
  hires: Users,
  compliance: ClipboardCheck,
  outgrowing: MonitorCog,
  construction: HardHat,
  buildout: DoorOpen,
  expansion: MapPinPlus,
} as const

// Renders "{first name}" style placeholders as visible tokens, so the sample can't be mistaken
// for a real email to a real business.
function withPlaceholders(text: string) {
  return text.split(/(\{[^}]+\})/g).map((part, index) =>
    part.startsWith("{") ? (
      <span
        key={index}
        className="rounded bg-blue-600/10 px-1 font-medium text-blue-700 dark:bg-blue-400/15 dark:text-blue-300"
      >
        {part}
      </span>
    ) : (
      part
    ),
  )
}

// One page per audience (/msp, /security). Same design system and shared components as the
// homepage; all copy comes from site.niches in src/config/site.ts.
export function NichePage({ nicheId }: { nicheId: NicheId }) {
  const niche = site.niches[nicheId]
  usePageMeta(niche.seo.title, niche.seo.description)

  // Scrolls to the booking section at the bottom (the same Calendly embed as the homepage,
  // which loads itself as it comes into view) and moves keyboard focus there.
  function handleBookClick(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault()
    scrollToId("book")
    const target = document.getElementById("book")
    if (target) {
      target.setAttribute("tabindex", "-1")
      target.focus({ preventScroll: true })
    }
  }

  return (
    <>
      <HeroSection
        className="-mt-16 pt-16"
        eyebrow={niche.cardTitle}
        title={{ regular: "", gradient: niche.hero.highlight, end: niche.hero.end }}
        description={niche.hero.subhead}
        gridOptions={{
          angle: 65,
          opacity: 0.4,
          cellSize: 50,
          lightLineColor: "#4a4a4a",
          darkLineColor: "#4a4a4a",
        }}
      >
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#book"
            onClick={handleBookClick}
            className={cn(pillPrimary, "w-full px-6 py-3 text-sm sm:w-auto")}
          >
            Book a call
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
            />
          </a>
          <Link
            to="/#how-it-works"
            className={cn(pillSecondary, "w-full px-6 py-3 text-sm sm:w-auto")}
          >
            See how it works
          </Link>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Email only, no cold callers. You approve every message. One {niche.singular} per metro.
        </p>
        <OtherNicheLink current={nicheId} />
      </HeroSection>

      <Section id="who" labelledBy="who-heading">
        <SectionHeading
          id="who-heading"
          eyebrow="Who it's for"
          title={`Built for ${niche.full}`}
        />
        <ul className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2 md:mt-16">
          {niche.whoFor.map((item, index) => (
            <li key={item}>
              <Reveal delay={(index % 2) * 75} className="h-full">
                <div className={cn(cardBase, "flex h-full gap-3 p-6")}>
                  <CircleCheck
                    aria-hidden="true"
                    className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400"
                  />
                  <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">{item}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="signals" labelledBy="signals-heading">
        <SectionHeading
          id="signals-heading"
          eyebrow="Growth signals we target"
          title="A real reason to talk, every time"
          description="We only email businesses showing a public sign they may need what you sell. Public information only: we never scan, probe, or test anyone's systems."
        />
        <ul
          className={cn(
            "mx-auto mt-12 grid gap-5 sm:grid-cols-2 md:mt-16 md:gap-6",
            niche.signals.length === 4 ? "max-w-5xl lg:grid-cols-4" : "max-w-5xl lg:grid-cols-3",
          )}
        >
          {niche.signals.map((signal, index) => {
            const Icon = signalIcons[signal.icon]
            return (
              <li key={signal.title}>
                <Reveal delay={index * 75} className="h-full">
                  <div className={cn(cardBase, cardHover, "h-full p-7")}>
                    <div className={iconChip}>
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-lg font-medium text-gray-900 dark:text-white">
                      {signal.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                      {signal.description}
                    </p>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ul>
        {niche.valuePoint && (
          <Reveal className="mx-auto mt-6 max-w-5xl">
            <div className="flex gap-4 rounded-2xl border border-blue-600/15 bg-blue-50/60 p-6 md:p-7 dark:border-blue-400/15 dark:bg-blue-500/[0.07]">
              <BadgeDollarSign
                aria-hidden="true"
                className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400"
              />
              <div>
                <h3 className="font-medium text-gray-900 dark:text-white">
                  {niche.valuePoint.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                  {niche.valuePoint.description}
                </p>
              </div>
            </div>
          </Reveal>
        )}
      </Section>

      <Section id="example" labelledBy="example-heading">
        <SectionHeading
          id="example-heading"
          eyebrow="What prospects see"
          title="An example opening email"
          description="Short, plain text, and about them. Readable in 20 seconds."
        />
        <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:mt-16 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-start">
          <Reveal>
            <figure className={cn(cardBase, "overflow-hidden")}>
              <div className="flex items-center justify-between gap-3 border-b border-black/[0.06] px-6 py-4 dark:border-white/[0.07]">
                <p className="min-w-0 text-sm text-gray-600 dark:text-gray-400">
                  <span className="font-medium text-gray-900 dark:text-white">Subject:</span>{" "}
                  {withPlaceholders(niche.exampleEmail.subject)}
                </p>
                <span className="shrink-0 rounded-full border border-black/10 px-2.5 py-0.5 text-xs font-medium text-gray-600 dark:border-white/15 dark:text-gray-300">
                  Example
                </span>
              </div>
              <blockquote className="space-y-4 px-6 py-6 text-[0.9375rem] leading-relaxed text-gray-800 dark:text-gray-200">
                {niche.exampleEmail.lines.map((line) => (
                  <p key={line}>{withPlaceholders(line)}</p>
                ))}
              </blockquote>
              <figcaption className="border-t border-black/[0.06] px-6 py-4 text-sm text-gray-600 dark:border-white/[0.07] dark:text-gray-400">
                Illustration only. Your real emails are written for your market, sent from
                separate domains, include an opt-out and a postal address, and go out only after
                you approve them.
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={100}>
            <div className={cn(cardBase, "p-7")}>
              <h3 id="approve-heading" className="text-lg font-semibold text-gray-900 dark:text-white">
                What you approve
              </h3>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                Nothing goes out without your OK.
              </p>
              <ul aria-labelledby="approve-heading" className="mt-5 space-y-3">
                {niche.approves.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-relaxed text-gray-700 dark:text-gray-300"
                  >
                    <CircleCheck
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-black/[0.06] pt-5 text-sm text-gray-700 dark:border-white/[0.07] dark:text-gray-300">
                You own the sending domains, the lead lists, and the copy. If you leave, they go
                with you.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section label="Pricing summary" className="py-12 md:py-16">
        <Reveal className="mx-auto max-w-4xl">
          <div className={cn(cardBase, "flex flex-col gap-6 p-7 md:flex-row md:items-center md:justify-between md:p-8")}>
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Same plan for every client
              </p>
              <p className="mt-1 flex items-baseline gap-1.5">
                <span className="text-3xl font-semibold tracking-tight text-gray-900 tabular-nums dark:text-white">
                  {formatUsd(site.pricing.plan.monthlyPrice)}
                </span>
                <span className="text-gray-600 dark:text-gray-400">/month</span>
              </p>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                {site.initialTermDays}-day initial term, then month-to-month with{" "}
                {site.cancellationNoticeDays} days' notice. No setup fee. Bad-fit calls and
                no-shows replaced. {site.exclusivity}
              </p>
            </div>
            <Link
              to="/#pricing"
              className={cn(pillSecondary, "shrink-0 px-5 py-2.5 text-sm")}
            >
              Full pricing and FAQ
            </Link>
          </div>
        </Reveal>
        <Reveal className="mx-auto mt-6 max-w-4xl">
          <ResultsGuarantee />
        </Reveal>
      </Section>

      <FinalCta />
    </>
  )
}

// Small cross-link so a visitor who landed on the wrong niche page can switch in one tap.
function OtherNicheLink({ current }: { current: NicheId }) {
  const here = site.niches[current]
  const other = site.nicheList.find((niche) => niche.id !== current)!
  return (
    <p className="text-sm text-gray-600 dark:text-gray-400">
      Not {here.singular.startsWith("MSP") ? "an" : "a"} {here.singular}?{" "}
      <Link
        to={other.path}
        className="inline-flex items-center gap-1 py-2 font-medium text-blue-700 underline-offset-2 hover:underline dark:text-blue-400"
      >
        See how it works for {other.short}
        <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
      </Link>
    </p>
  )
}
