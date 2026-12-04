import type { ReactNode } from "react"
import { Link } from "react-router-dom"
import { BookCallLink } from "@/components/book-call-link"
import { Logo } from "@/components/logo"
import { SectionLink } from "@/components/section-link"
import { site } from "@/config/site"

const starRows = [
  { y: 0.9, xs: [1, 2.2, 3.4, 4.6, 5.8] },
  { y: 1.9, xs: [1.6, 2.8, 4, 5.2] },
  { y: 2.9, xs: [1, 2.2, 3.4, 4.6, 5.8] },
  { y: 3.9, xs: [1.6, 2.8, 4, 5.2] },
]

function UsaFlag() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 19 10"
      className="h-3.5 w-auto shrink-0 rounded-[2px] shadow-[0_0_0_1px_rgba(0,0,0,0.12)] dark:shadow-[0_0_0_1px_rgba(255,255,255,0.15)]"
    >
      <rect width="19" height="10" fill="#fff" />
      {[0, 2, 4, 6, 8].map((y) => (
        <rect key={y} y={y} width="19" height="1" fill="#b22234" />
      ))}
      <rect width="7.6" height="5.4" fill="#3c3b6e" />
      {starRows.flatMap((row) =>
        row.xs.map((x) => <circle key={`${row.y}-${x}`} cx={x} cy={row.y} r="0.3" fill="#fff" />),
      )}
    </svg>
  )
}

// Links are full-width blocks with vertical padding so they're comfortable thumb targets on
// phones (~40px tall) while staying compact on desktop.
const linkClasses =
  "block py-2.5 transition-colors hover:text-blue-700 md:py-1.5 dark:hover:text-blue-400"

// One "Footer" navigation landmark holds all three groups; each group is a headed list.
function FooterGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-900 dark:text-white">
        {title}
      </h2>
      <ul className="mt-2 md:mt-3">{children}</ul>
    </div>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-black/5 dark:border-white/5">
      <div className="mx-auto max-w-screen-xl px-4 text-sm text-gray-600 dark:text-gray-400 md:px-8">
        <div className="flex items-center gap-2 border-b border-black/5 py-4 dark:border-white/5">
          <UsaFlag />
          <p>
            Proudly built and operated in the USA. Working with MSPs and commercial security
            integrators nationwide, one client per niche per metro.
          </p>
        </div>

        <div className="grid gap-10 py-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,3fr)] md:gap-8">
          <div className="flex flex-col items-start gap-1.5">
            <Logo className="text-lg" markClassName="h-[34px]" size="small" />
            <address className="mt-2 not-italic">
              {site.legalName} · {site.displayLocation}
            </address>
            <a href={`mailto:${site.email}`} className="py-1 hover:text-blue-700 dark:hover:text-blue-400">
              {site.email}
            </a>
            <BookCallLink size="sm" className="mt-3 max-lg:py-3" />
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 md:gap-x-8">
            <FooterGroup title="Who we help">
              {site.nicheList.map((niche) => (
                <li key={niche.id}>
                  <Link to={niche.path} className={linkClasses}>
                    {niche.cardTitle}
                  </Link>
                </li>
              ))}
            </FooterGroup>
            <FooterGroup title="Explore">
              <li>
                <SectionLink id="how-it-works" className={linkClasses}>
                  How it works
                </SectionLink>
              </li>
              <li>
                <SectionLink id="pricing" className={linkClasses}>
                  Pricing
                </SectionLink>
              </li>
              <li>
                <SectionLink id="faq" className={linkClasses}>
                  FAQ
                </SectionLink>
              </li>
              <li>
                <Link to="/contact" className={linkClasses}>
                  Ask a question
                </Link>
              </li>
            </FooterGroup>
            <FooterGroup title="Legal">
              <li>
                <Link to="/privacy" className={linkClasses}>
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className={linkClasses}>
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/cookies" className={linkClasses}>
                  Cookie Policy
                </Link>
              </li>
            </FooterGroup>
          </nav>
        </div>

        <p className="border-t border-black/5 py-6 dark:border-white/5">
          &copy; {new Date().getFullYear()} {site.legalName}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
