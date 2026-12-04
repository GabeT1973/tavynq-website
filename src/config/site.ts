// Every editable value on the site lives here: niches, offer, prices, links, contact details,
// and each page's title + meta description. index.html's <head> (title, meta, Open Graph,
// JSON-LD) is filled from this file at build time by the plugin in vite.config.ts, which also
// writes a copy of index.html per route with that route's own title/description/canonical (so
// crawlers that don't run JavaScript see the right tags). Change things here and rebuild.

// Hours a client has after each call to flag it as a bad fit (Bad-Fit Replacement).
const badFitWindowHours = 24
// Days of written notice either side gives to cancel after the initial term (FAQ + Terms).
const cancellationNoticeDays = 14
// Length of the initial term before plans go month-to-month (pricing, FAQ, Terms).
const initialTermDays = 90

// The two audiences we serve. Same service, same price, same process. Each gets its own page
// (path) with the content below; everything else on the site is shared and niche-neutral.
// Signal icons are picked in src/pages/niche.tsx by `icon` key.
const niches = {
  msp: {
    id: "msp",
    path: "/msp",
    // "Who we help" dropdown + homepage card.
    navLabel: "MSPs",
    cardTitle: "For MSPs",
    cardBlurb:
      "Reach local businesses opening offices, hiring, facing compliance pressure, or outgrowing their IT.",
    full: "managed IT service providers",
    short: "MSPs",
    singular: "MSP",
    hero: {
      highlight: "Qualified sales calls",
      end: "for managed IT service providers.",
      subhead:
        "We find local businesses with a real reason to rethink their IT, email them on your behalf with copy you approve, and book the interested ones on your calendar.",
    },
    whoFor: [
      "Owner-led MSPs that serve small and mid-sized businesses in a defined metro.",
      "You can take on new clients now and want sales calls, not another list of leads.",
      "Most of your growth so far has come from referrals, and you want something you can plan around.",
      "You'd rather not cold call or blast spam to get there.",
    ],
    signals: [
      {
        icon: "office",
        title: "New office or move",
        description:
          "Businesses opening a new location or relocating, which usually means new network, phones, and workstations to set up.",
      },
      {
        icon: "hires",
        title: "New hires",
        description:
          "Companies adding staff, from job postings and visible headcount growth. More people means more devices, accounts, and support.",
      },
      {
        icon: "compliance",
        title: "Compliance pressure",
        description:
          "Businesses in regulated fields, or whose own customers ask about security, that need more structured IT and documentation.",
      },
      {
        icon: "outgrowing",
        title: "Outgrowing their IT",
        description:
          "Teams posting for an in-house IT role, or relying on one stretched \"IT person\", that have outgrown ad-hoc support.",
      },
    ],
    valuePoint: null,
    // Illustrative only. {braces} are placeholders, styled as such on the page.
    exampleEmail: {
      subject: "{company}'s new office",
      lines: [
        "Hi {first name},",
        "Saw {company} is opening a second office in {city}. Congrats.",
        "A second location usually means network, phones, shared files, and logins all need sorting at once. That's the kind of setup {your MSP} handles for businesses your size.",
        "Worth a short call to compare notes?",
      ],
    },
    approves: [
      "Your ideal client profile: industries, company size, and the part of your metro we target.",
      "Which of your services we lead with (managed IT, security, cloud, compliance support, and so on).",
      "Every email, word for word, before anything is sent.",
      "The written definition of a qualified call.",
    ],
    seo: {
      title: "Qualified Sales Calls for MSPs | SignalFill",
      description:
        "SignalFill books qualified sales calls for managed IT service providers. We email local businesses showing public growth signals, with copy you approve. One flat monthly rate.",
    },
  },
  security: {
    id: "security",
    path: "/security",
    navLabel: "Security Integrators",
    cardTitle: "For Security Integrators",
    cardBlurb:
      "Reach businesses building new space, moving in, or adding locations, before the security plan is set.",
    full: "commercial security integrators",
    short: "security integrators",
    singular: "security integrator",
    hero: {
      highlight: "Qualified sales calls",
      end: "for commercial security integrators.",
      subhead:
        "Access control, video surveillance, intrusion, fire alarm, and monitoring. We find businesses with a real reason to talk security, email them on your behalf with copy you approve, and book the interested ones on your calendar.",
    },
    whoFor: [
      "Commercial security integrators installing access control, video surveillance, and intrusion systems, often fire alarm and monitoring too.",
      "You serve commercial clients (offices, retail, healthcare, warehouses, multi-tenant buildings) in a defined metro.",
      "You want more new commercial accounts, not just service calls from the ones you have.",
      "You'd rather not cold call or blast spam to get there.",
    ],
    signals: [
      {
        icon: "construction",
        title: "New commercial construction",
        description:
          "New buildings and major renovations, from public permits and project announcements.",
      },
      {
        icon: "buildout",
        title: "Tenant build-outs and move-ins",
        description:
          "Businesses building out or moving into commercial space, while doors, cabling, and cameras are still being planned.",
      },
      {
        icon: "expansion",
        title: "Expanding or adding locations",
        description:
          "Companies opening new sites or growing into more space, where each location needs its own access, video, and alarm setup.",
      },
    ],
    valuePoint: {
      title: "Why these signals pay off",
      description:
        "A new commercial account often means a sizable install up front, plus years of monitoring and service after it.",
    },
    exampleEmail: {
      subject: "Security for {company}'s new space",
      lines: [
        "Hi {first name},",
        "Saw {company} is moving into the new space on {street} this spring. Congrats on the move.",
        "Build-outs are usually the easiest time to plan access control and cameras, while the walls are still open. That's the kind of work {your company} does for businesses across {city}.",
        "Open to a short call while the plans are still flexible?",
      ],
    },
    approves: [
      "Your ideal client profile: property types, company size, and the part of your metro we target.",
      "Which of your services we lead with (access control, video, intrusion, fire alarm, monitoring).",
      "Every email, word for word, before anything is sent.",
      "The written definition of a qualified call.",
    ],
    seo: {
      title: "Qualified Sales Calls for Security Integrators | SignalFill",
      description:
        "SignalFill books qualified sales calls for commercial security integrators. We email businesses with new construction, build-outs, and expansions, with copy you approve.",
    },
  },
} as const

export type NicheId = keyof typeof niches
export type Niche = (typeof niches)[NicheId]

export const site = {
  name: "SignalFill",
  // Registered business name used in the legal pages. Update if it differs from the brand.
  legalName: "SignalFill",
  url: "https://www.signalfill.com",

  niches,
  // Both audiences, in display order (nav dropdown, homepage cards, footer).
  nicheList: [niches.msp, niches.security],
  // Short phrase for shared copy that covers both audiences.
  audiencePhrase: "MSPs and commercial security integrators",

  offer: {
    systemName: "The SignalFill Pipeline System",
    // Rendered as: start + highlighted part (blue gradient) + end. Any part can be empty.
    headline: {
      start: "",
      highlight: "Qualified sales calls",
      end: "for MSPs and commercial security integrators.",
    },
    subhead:
      "We email local businesses with a real reason to talk and book qualified sales calls on your calendar. One flat monthly rate. No long-term lock-in.",
  },

  badFitWindowHours,
  cancellationNoticeDays,
  initialTermDays,

  pricing: {
    // The one plan we sell, for both niches (pricing card + JSON-LD offer).
    plan: {
      name: "Standard",
      note: "Same plan for MSPs and security integrators, in any open metro.",
      monthlyPrice: 2000,
      terms: "Everything included, at one flat monthly rate.",
    },
    // Checklist on the pricing card.
    included: [
      `${initialTermDays}-day initial term, then month-to-month with ${cancellationNoticeDays} days' written notice`,
      "No setup fee",
      "Sending domains and inboxes included",
      "Bad-fit calls and no-shows replaced at no extra cost",
    ],
    // Shown below the pricing card.
    tailoredNote:
      "Covering multiple metros, committing to a longer term, or prefer quarterly or annual billing? We'll tailor your rate on the strategy call.",
  },

  // Results guarantee (pricing section, both niche pages, Terms). The conditions line under it
  // on the site is required: a guarantee's material conditions should sit next to the claim.
  // Never call it "risk-free" or "100% guaranteed".
  resultsGuarantee: {
    // TODO(Gabe): replace "[NUMBER]" with the real minimum (e.g. 3) before merging.
    minMeetings: "[NUMBER]",
    // Counted from the date the first outreach email is sent, not the signup date.
    days: 60,
    copyApprovalBusinessDays: 3,
    meetingResponseBusinessDays: 1,
  },

  // Exclusivity, in plain words (homepage, FAQ, niche pages, Terms).
  exclusivity:
    "One client per niche per metro. An MSP and a security integrator in the same city can both work with us, but never two of the same kind.",

  // What we target on every call. A call that misses any of these, or that the client flags
  // as a bad fit within badFitWindowHours, is replaced at no extra cost. Mirror whatever goes
  // in the written agreement.
  qualifiedCall: [
    "The business fits the ideal client profile we agree on in writing before launch (location in your metro, company size, and industry).",
    "The person on the call is a decision-maker, or brings one.",
    "They booked the call themselves after replying to our outreach.",
    "They show up to the scheduled call.",
  ],

  // Booking link, video, and contact details.
  calendlyUrl: "https://calendly.com/signalfill/msp-walkthrough",
  // YouTube video ID for the VSL (the part after "watch?v="). While empty, the video section
  // and the hero's "Watch" button are hidden.
  youtubeId: "",
  email: "gabe@signalfill.com",
  // Never put a street address in this repo (it's public on GitHub) or on the site. This is
  // all the public site shows (footer, Privacy, Terms, Cookie Policy).
  displayLocation: "Based in Florida",

  seo: {
    // Homepage (and the default every other page falls back to in index.html).
    title: "SignalFill | Qualified Sales Calls for MSPs and Security Integrators",
    description:
      "SignalFill books qualified sales calls for managed IT service providers and commercial security integrators with signal-based cold email. One flat monthly rate, no setup fee.",
    ogImage: "/og-image.png",
    ogImageAlt:
      "SignalFill: qualified sales calls for MSPs and commercial security integrators, booked with signal-based cold email.",
    // Every other indexable route. The build writes a static HTML copy for each (vite.config.ts),
    // and the page's usePageMeta call reads the same entry. Add new routes to the sitemap too.
    pages: {
      "/msp": niches.msp.seo,
      "/security": niches.security.seo,
      "/contact": {
        title: "Ask a question | SignalFill",
        description:
          "Have a question before you book? Send it to SignalFill and get a straight answer from the founder within 24-48 hours.",
      },
      "/privacy": {
        title: "Privacy Policy | SignalFill",
        description:
          "How SignalFill collects, uses, and protects information through its website and B2B outreach.",
      },
      "/terms": {
        title: "Terms of Service | SignalFill",
        description:
          "The terms that apply to using the SignalFill website and its B2B lead generation services.",
      },
      "/cookies": {
        title: "Cookie Policy | SignalFill",
        description:
          "The cookies and browser storage the SignalFill website uses, and what loads when you open the booking calendar.",
      },
    },
  },
} as const

export type PagePath = keyof typeof site.seo.pages

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
})

export function formatUsd(amount: number) {
  return usd.format(amount)
}
