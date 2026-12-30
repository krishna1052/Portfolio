import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import { person, seo } from './src/content/person.ts'

// GitHub Pages serves project sites from /<repository>/. The deploy workflow
// sets both values from the Pages configuration, so renames and custom domains work.
const base = `/${(process.env.BASE_PATH ?? '/Portfolio/').replace(/^\/+|\/+$/g, '')}/`.replace('//', '/')
const origin = (process.env.SITE_ORIGIN ?? 'https://krishna1052.github.io').replace(/\/+$/, '')
const siteUrl = origin + base

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function siteMetadata(): Plugin {
  const structuredData = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: person.name,
    jobTitle: person.role,
    description: seo.description,
    url: siteUrl,
    image: `${siteUrl}og.jpg`,
    email: `mailto:${person.email}`,
    worksFor: { '@type': 'Organization', name: person.employer },
    address: { '@type': 'PostalAddress', addressLocality: person.location, addressCountry: 'IN' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'BMS College of Engineering' },
    sameAs: [person.linkedin, person.github],
  }).replace(/</g, '\\u003c')

  const values: Record<string, string> = {
    '%SEO_TITLE%': escapeHtml(seo.title),
    '%SEO_DESCRIPTION%': escapeHtml(seo.description),
    '%NAME%': escapeHtml(person.name),
    '%EMAIL%': escapeHtml(person.email),
    '%SITE_URL%': siteUrl,
    '%STRUCTURED_DATA%': structuredData,
  }

  return {
    name: 'site-metadata',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) =>
        Object.entries(values).reduce((out, [token, value]) => out.replaceAll(token, () => value), html),
    },
  }
}

export default defineConfig({
  base,
  plugins: [react(), tailwindcss(), siteMetadata()],
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        notFound: fileURLToPath(new URL('./404.html', import.meta.url)),
      },
    },
  },
})
