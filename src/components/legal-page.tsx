import { Children, isValidElement, useMemo, type MouseEvent, type ReactNode } from "react"
import { ChevronDown } from "lucide-react"
import { scrollToId } from "@/lib/scroll"
import { useActiveSection } from "@/lib/use-active-section"
import { cn } from "@/lib/utils"

// "Billing and Cancellation" -> "billing-and-cancellation"
function slugify(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

type SectionProps = { title: string; children: ReactNode }

// Long legal pages get an "On this page" list built from their LegalSection titles: a sticky
// sidebar on desktop, a collapsible list at the top on phones and tablets.
export function LegalPage({
  title,
  lastUpdated,
  children,
}: {
  title: string
  lastUpdated: string
  children: ReactNode
}) {
  const sections = Children.toArray(children)
    .filter((child) => isValidElement<SectionProps>(child) && child.type === LegalSection)
    .map((child) => (child as React.ReactElement<SectionProps>).props.title)

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 md:px-8 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
      <aside className="hidden lg:block">
        <nav aria-label="On this page" className="sticky top-28">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-600 dark:text-gray-400">
            On this page
          </p>
          <TocList sections={sections} highlight className="mt-4 space-y-0.5 text-sm" />
        </nav>
      </aside>

      <div className="mx-auto max-w-3xl lg:mx-0">
        <h1 className="text-3xl font-semibold tracking-tight text-gray-900 dark:text-white md:text-4xl">
          {title}
        </h1>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Last updated: {lastUpdated}</p>

        <details className="group mt-8 rounded-2xl border border-black/[0.08] bg-white lg:hidden dark:border-white/[0.1] dark:bg-gray-900">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-5 py-3 text-sm font-medium text-gray-900 dark:text-white [&::-webkit-details-marker]:hidden">
            On this page ({sections.length} sections)
            <ChevronDown
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-blue-600 transition-transform group-open:rotate-180 motion-reduce:transition-none dark:text-blue-400"
            />
          </summary>
          <nav aria-label="On this page" className="border-t border-black/[0.06] px-3 pb-3 pt-2 dark:border-white/[0.08]">
            <TocList sections={sections} className="text-sm" />
          </nav>
        </details>

        <div className="mt-10 space-y-8 text-gray-700 dark:text-gray-300">{children}</div>
      </div>
    </div>
  )
}

function TocList({
  sections,
  className,
  highlight = false,
}: {
  sections: string[]
  className?: string
  // Desktop sidebar: mark the section currently being read (same scrollspy as the header).
  highlight?: boolean
}) {
  const ids = useMemo(() => sections.map(slugify), [sections])
  const active = useActiveSection(ids, highlight)

  function handleClick(event: MouseEvent<HTMLAnchorElement>, id: string) {
    event.preventDefault()
    scrollToId(id)
    window.history.replaceState(null, "", `#${id}`)
    // Move keyboard focus to the section heading, so Tab continues from there.
    document.getElementById(id)?.querySelector<HTMLElement>("h2")?.focus({ preventScroll: true })
  }

  return (
    <ul className={className}>
      {sections.map((section) => {
        const id = slugify(section)
        return (
          <li key={id}>
            <a
              href={`#${id}`}
              onClick={(event) => handleClick(event, id)}
              aria-current={active === id ? "location" : undefined}
              className={cn(
                "block rounded-lg px-2 py-2.5 transition-colors lg:py-1.5 hover:bg-black/[0.04] hover:text-blue-700 dark:hover:bg-white/[0.06] dark:hover:text-blue-400",
                active === id
                  ? "bg-black/[0.04] font-medium text-gray-900 dark:bg-white/[0.06] dark:text-white"
                  : "text-gray-600 dark:text-gray-400",
              )}
            >
              {section}
            </a>
          </li>
        )
      })}
    </ul>
  )
}

export function LegalSection({ title, children }: SectionProps) {
  return (
    <section id={slugify(title)}>
      <h2 tabIndex={-1} className="text-xl font-medium text-gray-900 focus:outline-none dark:text-white">
        {title}
      </h2>
      <div className="mt-3 space-y-3 leading-relaxed">{children}</div>
    </section>
  )
}

export function LegalList({ children }: { children: ReactNode }) {
  return <ul className="list-disc space-y-2 pl-5 marker:text-gray-400">{children}</ul>
}

export function LegalEmailLink({ email }: { email: string }) {
  return (
    <a href={`mailto:${email}`} className="underline underline-offset-2">
      {email}
    </a>
  )
}
