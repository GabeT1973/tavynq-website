// TODO(legal): DRAFT pending attorney review. Do not treat as final legal advice.
//
// Cookie list below was measured, not guessed: puppeteer + Edge against www.signalfill.com on
// 2026-12-03 (US), listing every cookie and storage key before and after the Calendly embed
// loaded. Re-run that check and update this page (and the Privacy Policy's Cookies section)
// whenever an embed, script, or analytics tool is added or Calendly changes its widget.
import { Link } from "react-router-dom"
import { LegalEmailLink, LegalList, LegalPage, LegalSection } from "@/components/legal-page"
import { site } from "@/config/site"
import { usePageMeta } from "@/lib/use-page-meta"

const strong = "font-medium text-gray-900 dark:text-white"
const cell = "border-b border-black/[0.06] px-3 py-2.5 align-top dark:border-white/[0.07]"
const linkClasses = "underline underline-offset-2"

const calendlyCookies = [
  {
    name: "__cf_bm",
    setBy: "Cloudflare, for Calendly (calendly.com)",
    purpose: "Bot protection for Calendly's scheduler",
    duration: "About 30 minutes",
  },
  {
    name: "_cfuvid",
    setBy: "Cloudflare, for Calendly (calendly.com)",
    purpose: "Rate limiting and security for Calendly's scheduler",
    duration: "Browser session",
  },
  {
    name: "_GRECAPTCHA",
    setBy: "Google reCAPTCHA (recaptcha.net), loaded by Calendly",
    purpose: "Spam and abuse protection on the booking form",
    duration: "About 6 months",
  },
]

export function Cookies() {
  usePageMeta(site.seo.pages["/cookies"].title, site.seo.pages["/cookies"].description)

  return (
    <LegalPage title="Cookie Policy" lastUpdated="December 3, 2026">
      <LegalSection title="The Short Version">
        <p>
          {site.name}'s own website code sets no cookies, and we don't use analytics,
          advertising, or tracking tools. The only third-party cookies come from the Calendly
          booking calendar near the bottom of our pages, which loads when you scroll to it.
          Those cookies, and what else Calendly loads, are listed below.
        </p>
      </LegalSection>

      <LegalSection title="What Our Site Stores">
        <LegalList>
          <li>
            <strong className={strong}>Cookies:</strong> none.
          </li>
          <li>
            <strong className={strong}>Theme preference:</strong> if you use the light/dark
            switch, your browser saves your choice under the name "theme" in its local storage.
            It stays on your device, is never sent to us, and you can clear it in your browser
            settings at any time.
          </li>
          <li>
            <strong className={strong}>Analytics and advertising:</strong> none. We don't use
            Google Analytics, ad pixels, heatmaps, or similar tools.
          </li>
          <li>
            <strong className={strong}>Fonts and icons:</strong> served from our own site, not
            from Google Fonts or another font service, so loading them sends nothing to a third
            party.
          </li>
          <li>
            <strong className={strong}>Hosting:</strong> our host, Vercel, doesn't set cookies
            on our public site. Like any web server, it processes basic technical data (such as
            IP address and browser type) to deliver and secure the site.
          </li>
        </LegalList>
      </LegalSection>

      <LegalSection title="The Calendly Booking Calendar">
        <p>
          Our booking calendar is provided by Calendly, LLC and shown in a frame on our home,
          MSP, and security integrator pages. It loads automatically when you scroll near the
          booking section. Once it loads, Calendly and its providers set their own cookies,
          under Calendly's control, not ours. When we tested on December 3, 2026, these
          cookies were set:
        </p>
        {/* Focusable so keyboard users can scroll the table sideways on small screens. */}
        <div
          tabIndex={0}
          role="region"
          aria-label="Calendly cookies (scrolls sideways on small screens)"
          className="overflow-x-auto rounded-xl border border-black/[0.06] dark:border-white/[0.07]"
        >
          <table className="w-full min-w-[34rem] text-left text-sm">
            <caption className="sr-only">Cookies set by the Calendly booking calendar</caption>
            <thead className="bg-black/[0.03] text-gray-900 dark:bg-white/[0.04] dark:text-white">
              <tr>
                <th scope="col" className={`${cell} font-medium`}>Cookie</th>
                <th scope="col" className={`${cell} font-medium`}>Set by</th>
                <th scope="col" className={`${cell} font-medium`}>Purpose</th>
                <th scope="col" className={`${cell} font-medium`}>Lasts</th>
              </tr>
            </thead>
            <tbody>
              {calendlyCookies.map((cookie) => (
                <tr key={cookie.name}>
                  <th scope="row" className={`${cell} font-mono text-xs font-normal text-gray-900 dark:text-white`}>
                    {cookie.name}
                  </th>
                  <td className={cell}>{cookie.setBy}</td>
                  <td className={cell}>{cookie.purpose}</td>
                  <td className={cell}>{cookie.duration}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Inside its frame, Calendly also loaded scripts from these services: Google Analytics,
          Google Tag Manager, Meta (Facebook) Pixel, Segment, Sprig, Braze, Stripe, and Airbrake.
          It stored identifiers in your browser's storage for Segment (anonymous visitor ID) and
          Sprig (user research), plus fraud-prevention data for Stripe. These tools may set more
          cookies or identifiers depending on your browser, its privacy settings, and where you
          are. Calendly can change what it loads at any time.
        </p>
        <p>
          If you'd rather not load Calendly at all, email us at{" "}
          <LegalEmailLink email={site.email} /> to arrange a time instead. You can also block
          third-party cookies in your browser settings. For details and your choices, see{" "}
          <a
            href="https://calendly.com/legal/privacy-notice"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClasses}
          >
            Calendly's Privacy Notice
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="Why There's No Cookie Banner">
        <p>
          Our own site doesn't set cookies or run analytics or tracking scripts, so there's
          nothing of ours to ask consent for. The cookies above belong to Calendly. If we ever
          add analytics or other non-essential tools to our site, we'll update this policy and
          ask for your consent first where the law requires it.
        </p>
      </LegalSection>

      <LegalSection title="More Information">
        <p>
          Our <Link to="/privacy" className={linkClasses}>Privacy Policy</Link> explains how we
          handle personal information. Questions? Email <LegalEmailLink email={site.email} />.
        </p>
        <address className="not-italic">
          {site.legalName}
          <br />
          {site.displayLocation}
        </address>
      </LegalSection>
    </LegalPage>
  )
}
