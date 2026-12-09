export const SITE_ORIGIN = 'https://ssrauniverse-boop.github.io'
export const SITE_BASE_PATH = '/ssra-universe-website'
export const SITE_URL = `${SITE_ORIGIN}${SITE_BASE_PATH}`
export const SITE_LOGO_URL = `${SITE_URL}/assets/ssra-universe-original-logo.png`

export const CANONICAL_ROUTES = [
  {
    key: 'home',
    routePath: '/',
    outputFile: 'index.html',
    canonicalUrl: `${SITE_URL}/`,
    breadcrumbName: 'Home',
    priority: '1.0',
  },
  {
    key: 'about',
    routePath: '/about/',
    outputFile: 'about/index.html',
    canonicalUrl: `${SITE_URL}/about/`,
    breadcrumbName: 'About Us',
    priority: '0.8',
  },
  {
    key: 'universe',
    routePath: '/universe/',
    outputFile: 'universe/index.html',
    canonicalUrl: `${SITE_URL}/universe/`,
    breadcrumbName: 'Our Universe',
    priority: '0.9',
  },
  {
    key: 'entertainment',
    routePath: '/entertainment/',
    outputFile: 'entertainment/index.html',
    canonicalUrl: `${SITE_URL}/entertainment/`,
    breadcrumbName: 'Entertainment',
    priority: '0.9',
  },
  {
    key: 'education',
    routePath: '/education/',
    outputFile: 'education/index.html',
    canonicalUrl: `${SITE_URL}/education/`,
    breadcrumbName: 'Educational Content',
    priority: '0.9',
  },
  {
    key: 'services',
    routePath: '/services/',
    outputFile: 'services/index.html',
    canonicalUrl: `${SITE_URL}/services/`,
    breadcrumbName: 'Our Services',
    priority: '0.9',
  },
  {
    key: 'contact',
    routePath: '/contact/',
    outputFile: 'contact/index.html',
    canonicalUrl: `${SITE_URL}/contact/`,
    breadcrumbName: 'Contact Us',
    priority: '0.8',
  },
  {
    key: 'privacy',
    routePath: '/privacy/',
    outputFile: 'privacy/index.html',
    canonicalUrl: `${SITE_URL}/privacy/`,
    breadcrumbName: 'Privacy Policy',
    priority: '0.5',
  },
]

export const CANONICAL_ROUTE_MAP = Object.fromEntries(
  CANONICAL_ROUTES.map((route) => [route.key, route])
)

export function getCanonicalUrl(pageKey) {
  return CANONICAL_ROUTE_MAP[pageKey]?.canonicalUrl || null
}
