import fs from 'node:fs'
import path from 'node:path'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { createServer } from 'vite'

const DIST_DIR = path.resolve('dist')
const MANIFEST_PATH = path.join(DIST_DIR, '.vite', 'manifest.json')
const INDEX_HTML_PATH = path.join(DIST_DIR, 'index.html')

function escapeHtmlAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function escapeHtmlText(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function buildAssetUrlMap(manifest, basePath) {
  const entries = []
  for (const [sourceKey, entry] of Object.entries(manifest)) {
    if (!entry?.file) continue
    const normalizedSource = `/${sourceKey.replace(/^\/+/, '')}`
    const prodUrl = `${basePath}/${entry.file.replace(/^\/+/, '')}`
    entries.push([`${basePath}${normalizedSource}`, prodUrl])
    entries.push([normalizedSource, prodUrl])
  }
  // Sort longest first so `${basePath}/src/...` is replaced before `/src/...`
  entries.sort((a, b) => b[0].length - a[0].length)
  return new Map(entries)
}

function rewriteDevAssetUrls(html, assetMap, basePath) {
  let updated = html
  for (const [devPath, prodUrl] of assetMap.entries()) {
    if (updated.includes(devPath)) {
      updated = updated.split(devPath).join(prodUrl)
    }
  }
  const doublePrefix = `${basePath}${basePath}/`
  if (updated.includes(doublePrefix)) {
    throw new Error(`Double base path prefix detected after rewrite: ${doublePrefix}`)
  }
  return updated
}

function buildJsonLd({ route, seo, siteUrl, siteLogoUrl }) {
  const organization = {
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: 'SSRA UNIVERSE',
    slogan: 'EVERY STORY. EVERY EMOTION. A BIGGER UNIVERSE.',
    description:
      'A creative studio and digital media universe where cinema, Tamil culture, storytelling, and purposeful education converge.',
    url: `${siteUrl}/`,
    logo: siteLogoUrl,
    email: 'mailto:ssrauniverse@gmail.com',
    sameAs: [
      'https://youtube.com/@ssrauniverse',
      'https://www.instagram.com/ssra_universe/',
      'https://www.facebook.com/share/1RDeN6M7JK/',
    ],
  }

  const website = {
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    url: `${siteUrl}/`,
    name: 'SSRA UNIVERSE',
    publisher: { '@id': `${siteUrl}/#organization` },
    inLanguage: ['en', 'ta'],
  }

  const webPage = {
    '@type': 'WebPage',
    '@id': `${route.canonicalUrl}#webpage`,
    url: route.canonicalUrl,
    name: seo.title,
    description: seo.description,
    isPartOf: { '@id': `${siteUrl}/#website` },
    about: { '@id': `${siteUrl}/#organization` },
    inLanguage: 'en',
  }

  const breadcrumbItems = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${siteUrl}/`,
    },
  ]

  if (route.key !== 'home') {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: route.breadcrumbName,
      item: route.canonicalUrl,
    })
  }

  const breadcrumb = {
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems,
  }

  return JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@graph': [organization, website, webPage, breadcrumb],
    },
    null,
    2
  )
}

function injectPageMetadataAndMarkup(templateHtml, { route, seo, appHtml, siteUrl, siteLogoUrl }) {
  const safeTitle = escapeHtmlText(seo.title)
  const safeTitleAttr = escapeHtmlAttr(seo.title)
  const safeDescAttr = escapeHtmlAttr(seo.description)
  const safeUrlAttr = escapeHtmlAttr(route.canonicalUrl)
  const jsonLd = buildJsonLd({ route, seo, siteUrl, siteLogoUrl })

  let html = templateHtml

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)

  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="description" content="${safeDescAttr}" />`
  )

  html = html.replace(
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:title" content="${safeTitleAttr}" />`
  )

  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:description" content="${safeDescAttr}" />`
  )

  html = html.replace(
    /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:url" content="${safeUrlAttr}" />`
  )

  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:title" content="${safeTitleAttr}" />`
  )

  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:description" content="${safeDescAttr}" />`
  )

  html = html.replace(
    /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/>/,
    `<link rel="canonical" href="${safeUrlAttr}" />`
  )

  html = html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">\n${jsonLd}\n    </script>`
  )

  if (!html.includes('<div id="root"></div>')) {
    throw new Error('Could not locate empty <div id="root"></div> placeholder in dist/index.html')
  }
  html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)

  return html
}

async function prerenderAllRoutes() {
  if (!fs.existsSync(INDEX_HTML_PATH)) {
    throw new Error('dist/index.html not found. Run `vite build` before prerendering.')
  }
  if (!fs.existsSync(MANIFEST_PATH)) {
    throw new Error('dist/.vite/manifest.json not found. Ensure build.manifest is enabled.')
  }

  const templateHtml = fs.readFileSync(INDEX_HTML_PATH, 'utf8')
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'))

  const server = await createServer({
    configFile: false,
    base: '/ssra-universe-website/',
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'error',
    esbuild: { jsx: 'automatic' },
  })

  try {
    const { CANONICAL_ROUTES, SITE_BASE_PATH, SITE_URL, SITE_LOGO_URL } = await server.ssrLoadModule(
      '/src/data/seoRoutes.js'
    )
    const { translations } = await server.ssrLoadModule('/src/i18n/translations.js')
    const { LanguageContext } = await server.ssrLoadModule('/src/context/useLanguage.js')
    const { Layout } = await server.ssrLoadModule('/src/components/Layout.jsx')
    const { HomePage } = await server.ssrLoadModule('/src/pages/HomePage.jsx')
    const { AboutPage } = await server.ssrLoadModule('/src/pages/AboutPage.jsx')
    const { UniversePage } = await server.ssrLoadModule('/src/pages/UniversePage.jsx')
    const { EntertainmentPage } = await server.ssrLoadModule('/src/pages/EntertainmentPage.jsx')
    const { EducationPage } = await server.ssrLoadModule('/src/pages/EducationPage.jsx')
    const { ServicesPage } = await server.ssrLoadModule('/src/pages/ServicesPage.jsx')
    const { ContactPage } = await server.ssrLoadModule('/src/pages/ContactPage.jsx')
    const { PrivacyPage } = await server.ssrLoadModule('/src/pages/PrivacyPage.jsx')

    const assetMap = buildAssetUrlMap(manifest, SITE_BASE_PATH)

    for (const route of CANONICAL_ROUTES) {
      const seo = translations.en.seo[route.key] || translations.en.seo.home
      const initialEntry = `${SITE_BASE_PATH}${route.routePath}`

      const tree = React.createElement(
        LanguageContext.Provider,
        {
          value: {
            lang: 'en',
            setLang: () => {},
            toggleLang: () => {},
            t: translations.en,
          },
        },
        React.createElement(
          MemoryRouter,
          { basename: SITE_BASE_PATH, initialEntries: [initialEntry] },
          React.createElement(
            Layout,
            null,
            React.createElement(
              Routes,
              null,
              React.createElement(Route, { path: '/', element: React.createElement(HomePage) }),
              React.createElement(Route, { path: '/about', element: React.createElement(AboutPage) }),
              React.createElement(Route, {
                path: '/universe',
                element: React.createElement(UniversePage),
              }),
              React.createElement(Route, {
                path: '/entertainment',
                element: React.createElement(EntertainmentPage),
              }),
              React.createElement(Route, {
                path: '/education',
                element: React.createElement(EducationPage),
              }),
              React.createElement(Route, {
                path: '/services',
                element: React.createElement(ServicesPage),
              }),
              React.createElement(Route, {
                path: '/contact',
                element: React.createElement(ContactPage),
              }),
              React.createElement(Route, {
                path: '/privacy',
                element: React.createElement(PrivacyPage),
              })
            )
          )
        )
      )

      const rawAppHtml = renderToStaticMarkup(tree)
      const rewrittenAppHtml = rewriteDevAssetUrls(rawAppHtml, assetMap, SITE_BASE_PATH)

      if (rewrittenAppHtml.includes('/src/assets/')) {
        throw new Error(`Unresolved /src/assets/ image path remained in prerendered ${route.outputFile}`)
      }
      if (!rewrittenAppHtml.includes('<h1')) {
        throw new Error(`Prerendered ${route.outputFile} is missing an <h1> heading`)
      }

      const finalHtml = injectPageMetadataAndMarkup(templateHtml, {
        route,
        seo,
        appHtml: rewrittenAppHtml,
        siteUrl: SITE_URL,
        siteLogoUrl: SITE_LOGO_URL,
      })

      const targetPath = path.join(DIST_DIR, route.outputFile)
      fs.mkdirSync(path.dirname(targetPath), { recursive: true })
      fs.writeFileSync(targetPath, finalHtml, 'utf8')
      console.log(`[prerender] Generated dist/${route.outputFile} -> ${route.canonicalUrl}`)
    }

    // Remove build-only .vite manifest folder so internal metadata is not published to GitHub Pages
    fs.rmSync(path.join(DIST_DIR, '.vite'), { recursive: true, force: true })
  } finally {
    await server.close()
  }
}

prerenderAllRoutes().catch((error) => {
  console.error('[prerender] Failed:', error)
  process.exit(1)
})
