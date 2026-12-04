// TODO(legal): DRAFT pending attorney review. Do not treat as final legal advice.
// Keep the Calendly / cookies details in sync with src/pages/cookies.tsx.
import { Link } from "react-router-dom"
import { LegalEmailLink, LegalList, LegalPage, LegalSection } from "@/components/legal-page"
import { site } from "@/config/site"
import { usePageMeta } from "@/lib/use-page-meta"

const strong = "font-medium text-gray-900 dark:text-white"
const linkClasses = "underline underline-offset-2"

export function Privacy() {
  usePageMeta(site.seo.pages["/privacy"].title, site.seo.pages["/privacy"].description)

  return (
    <LegalPage title="Privacy Policy" lastUpdated="December 3, 2026">
      <LegalSection title="Overview">
        <p>
          {site.legalName} ("{site.name}," "we," "us") is a lead generation agency for{" "}
          {site.niches.msp.full} (MSPs) and {site.niches.security.full}. We use email outreach
          to book sales calls for our own business and for our clients. This policy explains
          what information we collect through signalfill.com, our outreach, and our client
          work, and how we use it.
        </p>
      </LegalSection>

      <LegalSection title="Information You Give Us">
        <p>
          <strong className={strong}>Contact form.</strong> When you use our contact form, we
          collect your name, email address, company, and message. The form is delivered to our
          inbox by our email delivery provider, Resend. We use it only to answer you; we don't
          add you to a mailing list.
        </p>
        <p>
          <strong className={strong}>Email.</strong> If you email us, we receive your message
          and anything you include in it.
        </p>
        <p>
          <strong className={strong}>Booking a call (Calendly).</strong> When you book a call,
          Calendly collects the details you enter (such as your name, email, chosen time, and
          answers to booking questions) and shares them with us.
        </p>
      </LegalSection>

      <LegalSection title="Cookies, Analytics, and Embedded Services">
        <p>
          Our own site code sets no cookies, and we don't use analytics, advertising, or
          tracking tools. If you use the light/dark switch, your browser stores that choice on
          your device only.
        </p>
        <p>Our pages include these third-party services:</p>
        <LegalList>
          <li>
            <strong className={strong}>Calendly booking calendar.</strong> Shown in a frame on
            our home, MSP, and security integrator pages, and loaded automatically when you
            scroll near it. Once loaded, Calendly sets its own cookies (in our December 3, 2026
            test: <code>__cf_bm</code> and <code>_cfuvid</code> from Cloudflare for security,
            and <code>_GRECAPTCHA</code> from Google reCAPTCHA for spam protection). Inside its
            frame, Calendly also loaded Google Analytics, Google Tag Manager, Meta (Facebook)
            Pixel, Segment, Sprig, Braze, Stripe, and Airbrake, and stored visitor identifiers
            for Segment and Sprig in your browser. These are Calendly's tools, governed by{" "}
            <a
              href="https://calendly.com/legal/privacy-notice"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClasses}
            >
              Calendly's Privacy Notice
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            . Our "Book a call" buttons open Calendly's own site, where the same applies.
          </li>
          <li>
            <strong className={strong}>Fonts and icons.</strong> Served from our own site, so
            no request goes to Google Fonts or another font service.
          </li>
          <li>
            <strong className={strong}>Video (YouTube).</strong> We don't currently show video.
            If we add one, its preview image will load from YouTube, and the player will load,
            in YouTube's privacy-enhanced mode, only when you press play.
          </li>
        </LegalList>
        <p>
          Our <Link to="/cookies" className={linkClasses}>Cookie Policy</Link> lists every cookie
          in detail. Our hosting provider, Vercel, processes basic technical data (such as IP
          address and browser type) to deliver and secure the site.
        </p>
      </LegalSection>

      <LegalSection title="Business Contact Data for Outreach">
        <p>
          To run business-to-business outreach, we collect professional contact details (such
          as name, job title, company, work email, and company website) from business data
          providers and publicly available sources. We verify email addresses before sending.
        </p>
        <p>
          We also review publicly available information about businesses, such as job
          postings, office openings and moves, building permits and construction or tenant
          build-out announcements, company size, and published DNS and email security records.
          We only look at public information. We never scan, probe, or test anyone's systems.
        </p>
        <p>
          If you received an email from us or on a client's behalf, it was sent because your
          professional role appeared relevant to the sender's services.
        </p>
      </LegalSection>

      <LegalSection title="Email Outreach and CAN-SPAM">
        <p>
          Our outreach, including emails we send on clients' behalf, is designed to follow the
          U.S. CAN-SPAM Act. Every email identifies the sender, uses an honest subject line,
          includes a valid postal address, and includes a clear way to opt out of future
          emails.
        </p>
        <p>You can stop our emails at any time, in either of these ways:</p>
        <LegalList>
          <li>Use the opt-out included in any email we send.</li>
          <li>
            Email <LegalEmailLink email={site.email} /> with "remove" in the subject or message.
          </li>
        </LegalList>
        <p>
          We honor opt-outs promptly, and always within 10 business days. We add you to our
          suppression list so you aren't contacted again, by us or on behalf of any of our
          clients.
        </p>
      </LegalSection>

      <LegalSection title="How We Use Information">
        <p>
          We use information to reply to inquiries, schedule and hold calls, send relevant
          business outreach, deliver services to clients, send invoices, and keep our systems
          secure. We don't sell personal information.
        </p>
      </LegalSection>

      <LegalSection title="Data We Process for Clients">
        <p>
          When we run campaigns for a client, we process prospect information on that
          client's behalf and under our agreement with them. We use it only to run that
          client's campaigns, not for any other client or our own outreach. If you book a call
          with one of our clients, we share a short brief with them before the call, including
          your business details, the public information that led to our outreach, and your
          reply.
        </p>
      </LegalSection>

      <LegalSection title="Service Providers">
        <p>
          We share information only with providers that help us operate, and they may use it
          only to provide their services to us:
        </p>
        <LegalList>
          <li>
            <strong className={strong}>Vercel</strong>: website hosting
          </li>
          <li>
            <strong className={strong}>Resend</strong>: delivers contact form submissions to us
          </li>
          <li>
            <strong className={strong}>Zoho</strong>: our business email
          </li>
          <li>
            <strong className={strong}>Calendly</strong>: call scheduling
          </li>
          <li>
            <strong className={strong}>Smartlead</strong>: our email sending platform
          </li>
          <li>
            <strong className={strong}>Microsoft</strong>: the inboxes we send outreach from
          </li>
        </LegalList>
        <p>
          We also use business data and email verification providers to build and check
          prospect lists, and Stripe to process client payments. We may disclose information
          if required by law.
        </p>
      </LegalSection>

      <LegalSection title="Security">
        <p>
          We use reasonable safeguards to protect information, such as access controls and
          secure, reputable providers. No method of transmission or storage is completely
          secure, so we can't guarantee absolute security.
        </p>
      </LegalSection>

      <LegalSection title="Retention">
        <p>
          We keep information only as long as needed for the purposes above or as required by
          law. When a client engagement ends, we stop using that client's campaign data for
          outreach. We keep opt-out records indefinitely so we don't contact you again.
        </p>
      </LegalSection>

      <LegalSection title="Your Choices and Rights">
        <p>
          You can ask us to access, correct, or delete the personal information we hold about
          you, or to stop contacting you, by emailing <LegalEmailLink email={site.email} />.
          Depending on where you live (for example, California), you may have additional
          rights under local law. We won't discriminate against you for exercising them.
        </p>
      </LegalSection>

      <LegalSection title="Children">
        <p>
          Our site and services are for businesses and aren't directed to anyone under 18. We
          don't knowingly collect information from anyone under 18.
        </p>
      </LegalSection>

      <LegalSection title="Changes to This Policy">
        <p>
          We may update this policy from time to time. The "Last updated" date above shows when
          it last changed.
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>
          Questions about this policy? Email <LegalEmailLink email={site.email} />.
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
