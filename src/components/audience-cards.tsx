import { ArrowRight, Cctv, Server } from "lucide-react"
import { Link } from "react-router-dom"
import { cardBase, cardHover, iconChip } from "@/components/card"
import { Reveal } from "@/components/reveal"
import { site, type NicheId } from "@/config/site"
import { cn } from "@/lib/utils"

const icons: Record<NicheId, typeof Server> = { msp: Server, security: Cctv }

// Two cards right under the homepage hero: one per audience, each linking to its own page.
// The whole card is the link, so it's one tab stop with one clear name.
export function AudienceCards() {
  return (
    <nav aria-label="Who we help" className="relative z-10 mx-auto -mt-10 max-w-4xl px-4 md:-mt-16 md:px-8">
      <ul className="grid gap-4 sm:grid-cols-2 md:gap-5">
        {site.nicheList.map((niche, index) => {
          const Icon = icons[niche.id]
          return (
            <li key={niche.id}>
              <Reveal delay={index * 90} className="h-full">
                <Link
                  to={niche.path}
                  className={cn(cardBase, cardHover, "group flex h-full flex-col p-6 md:p-7")}
                >
                  <div className={iconChip}>
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </div>
                  <h2 className="mt-5 text-lg font-semibold text-gray-900 dark:text-white">
                    {niche.cardTitle}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                    {niche.cardBlurb}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400">
                    See how it works for {niche.short}
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
                    />
                  </span>
                </Link>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
