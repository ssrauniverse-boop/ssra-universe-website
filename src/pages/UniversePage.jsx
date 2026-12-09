import { Link } from 'react-router-dom'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { BRAND, MEDIA_ASSETS } from '../data/siteConfig'
import { useLanguage } from '../context/useLanguage'
import { usePageSeo } from '../hooks/usePageSeo'
import { EditorialImageCard } from '../components/EditorialImageCard'
import { ResilientImage } from '../components/ResilientImage'
import { YouTubeIcon } from '../components/SocialIcons'

const REALM_MEDIA = [
  {
    src: MEDIA_ASSETS.heroStage,
    fallback: MEDIA_ASSETS.fallbackCinema,
    alt: 'Cinema and filmmaking soundstage with warm spotlighting',
    to: '/entertainment/',
  },
  {
    src: MEDIA_ASSETS.educationStudio,
    fallback: MEDIA_ASSETS.fallbackEducation,
    alt: 'Creative storytelling desk with scripts and storyboards',
    to: '/services/',
  },
  {
    src: MEDIA_ASSETS.tamilHeritage,
    fallback: MEDIA_ASSETS.fallbackTemple,
    alt: 'Tamil temple gopuram at twilight symbolizing Tamil heritage and culture',
    to: '/education/',
  },
  {
    src: MEDIA_ASSETS.digitalMedia,
    fallback: MEDIA_ASSETS.fallbackStudio,
    alt: 'Digital media broadcast and multi-platform studio workstation',
    to: '/entertainment/',
  },
  {
    src: MEDIA_ASSETS.animationStudio,
    fallback: MEDIA_ASSETS.fallbackCinema,
    alt: 'Original creative projects and 3D character animation workstation',
    to: '/services/',
  },
  {
    src: MEDIA_ASSETS.postProduction,
    fallback: MEDIA_ASSETS.fallbackStudio,
    alt: 'Visual creativity color grading and post-production cinema suite',
    to: '/services/',
  },
]

export function UniversePage() {
  usePageSeo('universe')
  const { t } = useLanguage()

  const coreRealms = t.universe.realms.slice(0, 6)
  const finalRealm = t.universe.realms[6]

  return (
    <>
      {/* PAGE HERO */}
      <section className="border-b border-white/10 bg-[#1B1035] py-16 md:py-22">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex max-w-3xl flex-col gap-4">
            <p className="text-sm font-semibold text-[#E8A33D]">{t.universe.eyebrow}</p>
            <h1 className="font-heading text-3xl leading-tight font-extrabold text-[#F8F7FB] sm:text-5xl">
              {t.universe.title}
            </h1>
            <p className="text-lg leading-relaxed text-[#D2CFE0]">{t.universe.intro}</p>
          </div>
        </div>
      </section>

      {/* SIX-CARD IMAGE-LED CREATIVE ECOSYSTEM + EXPERIMENTAL CONCEPTS */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 md:py-22 lg:px-8">
        <div className="mb-12 flex max-w-2xl flex-col gap-2.5">
          <p className="text-sm font-semibold text-[#E8A33D]">{t.universe.realmsEyebrow}</p>
          <h2 className="font-heading text-3xl font-bold text-[#F8F7FB] sm:text-4xl">
            {t.universe.realmsHeading}
          </h2>
        </div>

        {/* All six core realms in one consistent image-led six-card grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {coreRealms.map((realm, idx) => {
            const media = REALM_MEDIA[idx]
            return (
              <EditorialImageCard
                key={realm.num}
                num={realm.num}
                title={realm.title}
                desc={realm.desc}
                imageSrc={media.src}
                fallbackSrc={media.fallback}
                imageAlt={media.alt}
                to={media.to}
                actionLabel={t.common.explore}
              />
            )
          })}
        </div>

        {/* Seventh Realm: Experimental Creative Concepts (full-width image-led feature) */}
        {finalRealm && (
          <article className="mt-8 grid grid-cols-1 items-stretch overflow-hidden rounded-xl border border-[#E8A33D]/55 bg-[#1B1035] lg:grid-cols-12">
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#0C081A] lg:col-span-5 lg:aspect-auto">
              <ResilientImage
                src={MEDIA_ASSETS.aiVisuals}
                fallbackSrc={MEDIA_ASSETS.fallbackStudio}
                alt="Experimental AI-assisted cinematic visual storytelling studio"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between gap-6 p-8 lg:col-span-7">
              <div className="flex flex-col gap-3">
                <span className="font-heading text-sm font-bold text-[#E8A33D] tabular-nums">
                  {finalRealm.num}
                </span>
                <h3 className="font-heading text-2xl font-bold text-[#F8F7FB] sm:text-3xl">
                  {finalRealm.title}
                </h3>
                <p className="text-base leading-relaxed text-[#D2CFE0]">{finalRealm.desc}</p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/services/"
                  className="inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-lg bg-[#E8A33D] px-6 py-3 text-sm font-bold text-[#1B1035] whitespace-nowrap transition-colors duration-200 hover:bg-[#F5BE62]"
                >
                  <span>{t.common.viewServices}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to={`/contact/?subject=${encodeURIComponent(finalRealm.title)}`}
                  className="inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-lg border border-[#33255B] bg-[#0C081A] px-5 py-3 text-sm font-semibold text-[#F8F7FB] whitespace-nowrap transition-colors duration-200 hover:border-[#E8A33D] hover:text-[#F5BE62]"
                >
                  <span>{t.common.enquireNow}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        )}
      </section>

      {/* CLEAN DESTINATION HUB ACROSS SSRA UNIVERSE (replaces removed unwanted video cards cleanly) */}
      <section className="border-t border-white/10 bg-[#1B1035]/40 py-16 md:py-22">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="flex max-w-2xl flex-col gap-3">
              <p className="text-sm font-semibold text-[#E8A33D]">{t.universe.hubEyebrow}</p>
              <h2 className="font-heading text-3xl font-bold text-[#F8F7FB] sm:text-4xl">
                {t.universe.hubHeading}
              </h2>
              <p className="text-base text-[#D2CFE0]">{t.universe.hubSub}</p>
            </div>

            <a
              href={BRAND.socials.youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] shrink-0 items-center gap-2.5 self-start rounded-lg bg-[#E63946] px-6 py-3 text-sm font-bold text-white whitespace-nowrap transition-colors duration-200 hover:bg-[#d32f3c] md:self-auto"
            >
              <YouTubeIcon className="h-4 w-4" />
              <span>{t.common.visitYoutube}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {t.universe.hubCards.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group flex h-full flex-col justify-between gap-5 rounded-xl border border-[#33255B] bg-[#1B1035] p-6 transition-colors duration-200 hover:border-[#E8A33D]/75"
              >
                <div className="flex flex-col gap-2.5">
                  <p className="text-xs font-semibold text-[#E8A33D]">{item.meta}</p>
                  <h3 className="font-heading text-xl font-bold text-[#F8F7FB] transition-colors duration-200 group-hover:text-[#F5BE62]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#D2CFE0]">{item.desc}</p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#E8A33D] group-hover:text-[#F5BE62]">
                  <span>{item.cta}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
