import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Globe, Mail, Menu, X } from 'lucide-react'
import { BRAND } from '../data/siteConfig'
import { useLanguage } from '../context/useLanguage'
import { FacebookIcon, InstagramIcon, YouTubeIcon } from './SocialIcons'

const NAV_LINKS = [
  { to: '/', key: 'home', end: true },
  { to: '/about/', key: 'about' },
  { to: '/universe/', key: 'universe' },
  { to: '/entertainment/', key: 'entertainment' },
  { to: '/education/', key: 'education' },
  { to: '/services/', key: 'services' },
  { to: '/contact/', key: 'contact' },
]

export function Layout({ children }) {
  const { lang, setLang, t } = useLanguage()
  const [menuOpenPath, setMenuOpenPath] = useState(null)
  const location = useLocation()
  const mobileMenuOpen = menuOpenPath === location.pathname

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [location.pathname])

  return (
    <div className="flex min-h-screen flex-col bg-[#0C081A] text-[#F8F7FB]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-[#E8A33D] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#1B1035]"
      >
        {t.nav.skipToContent}
      </a>

      {/* Header: compact single-row sticky navigation */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0C081A]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Brand Zone: original emblem + clean single-line wordmark */}
          <Link
            to="/"
            className="flex shrink-0 items-center gap-3 rounded-lg py-1 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A33D]"
          >
            <img
              src={BRAND.logo}
              alt="SSRA UNIVERSE Official Logo"
              className="h-10 w-10 shrink-0 object-contain"
              referrerPolicy="no-referrer"
            />
            <span className="font-heading text-lg font-bold tracking-wide text-[#F8F7FB] whitespace-nowrap">
              {BRAND.name}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-5 xl:gap-6 lg:flex">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-[#E8A33D] underline decoration-[#E8A33D] decoration-2 underline-offset-8'
                      : 'text-[#D2CFE0] hover:text-[#F5BE62]'
                  }`
                }
              >
                {t.nav[item.key]}
              </NavLink>
            ))}
          </nav>

          {/* Language Switcher + Mobile Menu Trigger */}
          <div className="flex shrink-0 items-center gap-2.5">
            <div
              role="group"
              aria-label={t.nav.langSwitchAria}
              className="inline-flex items-center rounded-lg border border-[#33255B] bg-[#1B1035] p-1"
            >
              <Globe className="mr-1.5 ml-1.5 hidden h-3.5 w-3.5 text-[#E8A33D] sm:block" aria-hidden="true" />
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`min-h-[32px] cursor-pointer rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition-colors duration-200 ${
                  lang === 'en'
                    ? 'bg-[#E8A33D] text-[#1B1035]'
                    : 'text-[#D2CFE0] hover:text-[#F8F7FB]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLang('ta')}
                aria-pressed={lang === 'ta'}
                className={`min-h-[32px] cursor-pointer rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition-colors duration-200 ${
                  lang === 'ta'
                    ? 'bg-[#E8A33D] text-[#1B1035]'
                    : 'text-[#D2CFE0] hover:text-[#F8F7FB]'
                }`}
              >
                தமிழ்
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                setMenuOpenPath((prev) => (prev === location.pathname ? null : location.pathname))
              }
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-[#33255B] bg-[#1B1035] text-[#F8F7FB] transition-colors duration-200 hover:border-[#E8A33D] lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-navigation-drawer"
            className="border-t border-white/10 bg-[#1B1035] px-4 py-5 lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="mx-auto flex max-w-[1280px] flex-col gap-1">
              {[...NAV_LINKS, { to: '/privacy/', key: 'privacy' }].map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `flex min-h-[44px] items-center rounded-lg px-3 py-2 text-base font-medium transition-colors duration-200 ${
                      isActive
                        ? 'bg-[#26184A] text-[#E8A33D]'
                        : 'text-[#D2CFE0] hover:bg-[#26184A]/60 hover:text-[#F8F7FB]'
                    }`
                  }
                >
                  {t.nav[item.key]}
                </NavLink>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Editorial Footer */}
      <footer className="border-t border-white/10 bg-[#0C081A] pt-14 pb-10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-10 md:grid-cols-12">
            {/* Brand Identity */}
            <div className="flex flex-col gap-4 md:col-span-5">
              <Link to="/" className="flex items-center gap-3.5 self-start">
                <img
                  src={BRAND.logo}
                  alt="SSRA UNIVERSE Official Logo"
                  className="h-14 w-14 shrink-0 object-contain"
                  referrerPolicy="no-referrer"
                />
                <div className="flex flex-col">
                  <span className="font-heading text-xl font-bold tracking-wide text-[#F8F7FB]">
                    {BRAND.name}
                  </span>
                  <span className="text-xs font-semibold tracking-wider text-[#E8A33D]">
                    {BRAND.tagline}
                  </span>
                </div>
              </Link>
              <p className="max-w-md text-sm leading-relaxed text-[#D2CFE0]">
                {t.common.footerDesc}
              </p>
              <p className="text-xs text-[#9B96B2]">{t.common.footerNoLoginNote}</p>
            </div>

            {/* All 8 Website Routes */}
            <div className="flex flex-col gap-3 md:col-span-4">
              <h2 className="font-heading text-sm font-bold tracking-wide text-[#E8A33D]">
                {t.common.footerNavTitle}
              </h2>
              <nav aria-label="Footer Navigation" className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                {[...NAV_LINKS, { to: '/privacy/', key: 'privacy' }].map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="text-sm text-[#D2CFE0] transition-colors duration-200 hover:text-[#F5BE62]"
                  >
                    {t.nav[item.key]}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Direct Email & Official Social Links */}
            <div className="flex flex-col gap-3 md:col-span-3">
              <h2 className="font-heading text-sm font-bold tracking-wide text-[#E8A33D]">
                {t.common.footerContactTitle}
              </h2>
              <a
                href={`mailto:${BRAND.email}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#F8F7FB] transition-colors duration-200 hover:text-[#F5BE62]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#E8A33D]" aria-hidden="true" />
                <span>{BRAND.email}</span>
              </a>

              <div className="pt-2">
                <p className="mb-2.5 text-xs font-medium text-[#9B96B2]">
                  {t.common.footerChannelsTitle}
                </p>
                <div className="flex items-center gap-2.5">
                  <a
                    href={BRAND.socials.youtube.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="SSRA UNIVERSE on YouTube"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#33255B] bg-[#1B1035] text-[#F8F7FB] transition-colors duration-200 hover:border-[#E8A33D] hover:text-[#E8A33D]"
                  >
                    <YouTubeIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={BRAND.socials.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="SSRA UNIVERSE on Instagram"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#33255B] bg-[#1B1035] text-[#F8F7FB] transition-colors duration-200 hover:border-[#E8A33D] hover:text-[#E8A33D]"
                  >
                    <InstagramIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={BRAND.socials.facebook.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="SSRA UNIVERSE on Facebook"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#33255B] bg-[#1B1035] text-[#F8F7FB] transition-colors duration-200 hover:border-[#E8A33D] hover:text-[#E8A33D]"
                  >
                    <FacebookIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-3 pt-6 text-xs text-[#9B96B2] sm:flex-row">
            <p>{t.common.footerCopyright}</p>
            <div className="flex items-center gap-4">
              <Link to="/privacy/" className="transition-colors duration-200 hover:text-[#F5BE62]">
                {t.nav.privacy}
              </Link>
              <span aria-hidden="true">·</span>
              <Link to="/contact/" className="transition-colors duration-200 hover:text-[#F5BE62]">
                {t.nav.contact}
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
