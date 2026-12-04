# SignalFill website

Marketing site for **SignalFill**, a lead generation agency for managed IT service providers
(MSPs) and commercial security integrators. We use signal-based cold email to book qualified
sales calls. A shared homepage (pricing, FAQ, an optional VSL, "Book a call" via Calendly),
one page per niche (`/msp`, `/security`), and Privacy / Terms / Cookie policies. Live at
https://www.signalfill.com.

## Editing content

Almost everything you'd want to change lives in **`src/config/site.ts`**:

- both niches (`site.niches`: card text, niche-page hero, signals, example email, what the
  client approves), offer/headline, hero subhead, exclusivity wording
- pricing (the single Standard plan's monthly rate), what it includes, the tailored-plans
  note, and the bad-fit window
- the "qualified call" definition
- Calendly URL, YouTube video ID (the video section stays hidden until it is set), contact
  email, public display location (city/region only)
- every page's title and meta description (`site.seo.pages`), and social preview text

`index.html`'s `<head>` (title, meta, Open Graph, JSON-LD) is filled from that file at build
time by a small plugin in `vite.config.ts`, so edit the config, not `index.html`.

Real client results go in `src/components/results-section.tsx` (then un-comment
`<ResultsSection />` in `src/pages/home.tsx`). Real results only.

## Stack

React 19 + TypeScript + Vite, Tailwind CSS v4, lucide-react icons, Geist font. Hosted on
Vercel. `api/contact.ts` is a Vercel function that emails contact-form submissions through
[Resend](https://resend.com) from `website@notify.signalfill.com` (env vars: `RESEND_API_KEY`,
required; `CONTACT_TO_EMAIL`, optional, defaults to gabe@signalfill.com).

## Commands

```bash
npm install
npm run dev             # local dev server (no api/ functions; use `vercel dev` for the contact form)
npm run build           # type-check + production build into dist/
npm run lint            # oxlint
npm run preview         # serve the production build
npm run check:overflow  # horizontal-overflow check across widths/themes/pages (dev server must be running)
```

## Other files

- `vercel.json`: redirects for removed pages + SPA rewrite.
- `public/robots.txt`, `public/sitemap.xml`, `public/site.webmanifest`: SEO / install metadata.
- `public/og-image.png`: link-preview image, generated from `scripts/og-image.html` with
  `node scripts/render-og-image.mjs`.
- `scripts/generate-brand-assets.mjs`: regenerates the header logo mark, favicons, and app
  icons from `src/assets/brand/signalfill-logo-master.png` (run `npm i --no-save sharp potrace`
  first; see the script header).
