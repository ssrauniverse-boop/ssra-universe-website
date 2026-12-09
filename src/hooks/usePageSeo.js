import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useLanguage } from '../context/useLanguage'
import { getCanonicalUrl } from '../data/seoRoutes'

const INDEXABLE_ROBOTS =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'

function upsertMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]')
  if (!href) {
    if (el) el.remove()
    return
  }
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export function usePageSeo(pageKey) {
  const { t, lang } = useLanguage()
  const location = useLocation()

  useEffect(() => {
    const seo = t.seo[pageKey] || t.seo.home
    const isNotFound = pageKey === 'notFound'
    const canonicalUrl = isNotFound ? null : getCanonicalUrl(pageKey)

    document.title = seo.title
    document.documentElement.lang = lang

    upsertMeta('name', 'description', seo.description)
    upsertMeta('name', 'robots', isNotFound ? 'noindex, follow' : INDEXABLE_ROBOTS)
    upsertMeta('name', 'googlebot', isNotFound ? 'noindex, follow' : 'index, follow')
    upsertMeta('property', 'og:title', seo.title)
    upsertMeta('property', 'og:description', seo.description)
    upsertMeta('property', 'og:locale', lang === 'ta' ? 'ta_IN' : 'en_US')
    if (canonicalUrl) {
      upsertMeta('property', 'og:url', canonicalUrl)
    }
    upsertMeta('name', 'twitter:title', seo.title)
    upsertMeta('name', 'twitter:description', seo.description)
    upsertCanonical(canonicalUrl)
  }, [pageKey, t, lang, location.pathname])
}
