import fs from 'node:fs'
import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { site } from './src/config/site.ts'

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

// The single plan, priced per month (UN/CEFACT unit code MON). Same offer for both niches.
const offer = {
  '@type': 'Offer',
  name: site.pricing.plan.name,
  url: `${site.url}/#pricing`,
  price: site.pricing.plan.monthlyPrice,
  priceCurrency: 'USD',
  priceSpecification: {
    '@type': 'UnitPriceSpecification',
    price: site.pricing.plan.monthlyPrice,
    priceCurrency: 'USD',
    referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' },
  },
  availability: 'https://schema.org/InStock',
}

// Fills the {{...}} placeholders in index.html from src/config/site.ts, so the title, meta
// description, Open Graph tags, and structured data crawlers see come from the one config file.
// After the build it also writes dist/<route>/index.html for every route in site.seo.pages, a
// copy of index.html with that page's own title, description, canonical, and og/twitter tags.
// Vercel serves real files before applying the SPA rewrite in vercel.json, so crawlers that
// don't run JavaScript (link previews, AI crawlers) get the right tags per page; the React app
// still boots and renders normally on top.
function siteMetaPlugin(): Plugin {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${site.url}/#organization`,
        name: site.name,
        url: `${site.url}/`,
        logo: `${site.url}/icon-512.png`,
        email: site.email,
        // Region only - never a street address (see site.displayLocation).
        address: { '@type': 'PostalAddress', addressRegion: 'FL', addressCountry: 'US' },
      },
      ...site.nicheList.map((niche) => ({
        '@type': 'Service',
        '@id': `${site.url}${niche.path}#service`,
        name: `${site.name} lead generation for ${niche.short}`,
        url: `${site.url}${niche.path}`,
        serviceType: 'B2B lead generation and appointment setting',
        description: niche.seo.description,
        provider: { '@id': `${site.url}/#organization` },
        areaServed: { '@type': 'Country', name: 'United States' },
        audience: { '@type': 'BusinessAudience', name: niche.full },
        offers: offer,
      })),
    ],
  }

  const values: Record<string, string> = {
    title: escapeHtml(site.seo.title),
    description: escapeHtml(site.seo.description),
    name: escapeHtml(site.name),
    url: escapeHtml(site.url),
    ogImage: escapeHtml(`${site.url}${site.seo.ogImage}`),
    ogImageAlt: escapeHtml(site.seo.ogImageAlt),
    jsonLd: JSON.stringify(jsonLd).replace(/</g, '\u003c'),
  }

  let outDir = 'dist'

  return {
    name: 'site-meta',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    transformIndexHtml(html) {
      return html.replace(/\{\{(\w+)\}\}/g, (match, key: string) => values[key] ?? match)
    },
    writeBundle() {
      const home = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8')
      const homeUrl = `${values.url}/`
      for (const [route, meta] of Object.entries(site.seo.pages)) {
        const title = escapeHtml(meta.title)
        const description = escapeHtml(meta.description)
        const url = escapeHtml(`${site.url}${route}`)
        const html = home
          .replace(`<title>${values.title}</title>`, `<title>${title}</title>`)
          .replaceAll(`content="${values.title}"`, `content="${title}"`)
          .replaceAll(`content="${values.description}"`, `content="${description}"`)
          .replace(`<link rel="canonical" href="${homeUrl}" />`, `<link rel="canonical" href="${url}" />`)
          .replace(`<meta property="og:url" content="${homeUrl}" />`, `<meta property="og:url" content="${url}" />`)
        if (html.includes(`content="${values.description}"`) || !html.includes(`href="${url}"`)) {
          throw new Error(`site-meta: failed to rewrite meta tags for ${route}`)
        }
        const file = path.join(outDir, route.slice(1), 'index.html')
        fs.mkdirSync(path.dirname(file), { recursive: true })
        fs.writeFileSync(file, html)
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [siteMetaPlugin(), react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
})
