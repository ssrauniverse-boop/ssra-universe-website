import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  Clapperboard,
  Compass,
  Film,
  Mail,
} from 'lucide-react'
import { BRAND, MEDIA_ASSETS, OFFICIAL_VIDEOS } from '../data/siteConfig'
import { useLanguage } from '../context/useLanguage'
import { usePageSeo } from '../hooks/usePageSeo'
import { ResilientImage } from '../components/ResilientImage'
import { VideoCard } from '../components/VideoCard'
import { FacebookIcon, InstagramIcon, YouTubeIcon } from '../components/SocialIcons'

const PILLAR_ICONS = [Film, BookOpen, Compass, Clapperboard]
const SHOWCASE_IMAGES = [
  { src: MEDIA_ASSETS.heroStage, fallback: MEDIA_ASSETS.fallbackCinema, alt: 'SSRA UNIVERSE cinematic production soundstage' },
  { src: MEDIA_ASSETS.tamilHeritage, fallback: MEDIA_ASSETS.fallbackTemple, alt: 'Tamil temple gopuram at twilight symbolizing Tamil cultural heritage' },
  { src: MEDIA_ASSETS.postProduction, fallback: MEDIA_ASSETS.fallbackStudio, alt: 'Cinema color grading and post-production studio suite' },
]

export function HomePage() {
  usePageSeo('home')
  const { t } = useLanguage()

  const featuredVideos = OFFICIAL_VIDEOS.filter((v) => v.featured).slice(0, 6)

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0">
          <ResilientImage
            src={MEDIA_ASSETS.heroStage}
            fallbackSrc={MEDIA_ASSETS.fallbackCinema}
            alt="SSRA UNIVERSE cinematic studio soundstage"
            loading="eager"
            className="h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0C081A]/95 via-[#1B1035]/85 to-[#0C081A]/90" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C081A] via-transparent to-[#0C081A]/40" />
        </div>

        <div className="relative z-10 mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:px-8">
          <div className="flex flex-col gap-6 lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#E8A33D] sm:text-sm">
              {BRAND.tagline}
            </p>

            <h1 className="font-heading text-4xl leading-[1.1] font-extrabold tracking-tight text-[#F8F7FB] sm:text-5xl lg:text-6xl">
              {BRAND.name}
            </h1>

            <p className="max-w-2xl text-lg leading-relaxed text-[#D2CFE0] sm:text-xl">
              {t.home.heroIntro}
            </p>

            <p className="text-sm font-medium text-[#9B96B2]">{t.home.heroSubNote}</p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/universe/"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#E8A33D] px-6 py-3 text-sm font-bold text-[#1B1035] whitespace-nowrap transition-colors duration-200 hover:bg-[#F5BE62]"
              >
                <span>{t.common.exploreUniverse}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                to="/entertainment/"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-[#E8A33D]/60 bg-[#1B1035]/80 px-6 py-3 text-sm font-semibold text-[#F8F7FB] whitespace-nowrap transition-colors duration-200 hover:border-[#E8A33D] hover:bg-[#26184A]"
              >
                <span>{t.common.exploreEntertainment}</span>
              </Link>

              <Link
                to="/contact/"
                className="inline-flex min-h-[46px] items-center justify-center px-3 py-3 text-sm font-semibold text-[#E8A33D] whitespace-nowrap transition-colors duration-200 hover:text-[#F5BE62]"
              >
                {t.common.contactStudio}
              </Link>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <img
              src={BRAND.logo}
              alt="SSRA UNIVERSE Official Circular Emblem"
              className="h-60 w-60 object-contain drop-shadow-[0_20px_48px_rgba(0,0,0,0.6)] sm:h-76 sm:w-76 lg:h-84 lg:w-84"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* FOUR CREATIVE PILLARS */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 md:py-22 lg:px-8">
        <div className="mb-12 flex max-w-2xl flex-col gap-3">
          <p className="text-sm font-semibold text-[#E8A33D]">{t.home.pillarsEyebrow}</p>
          <h2 className="font-heading text-3xl leading-tight font-bold text-[#F8F7FB] sm:text-4xl">
            {t.home.pillarsHeading}
          </h2>
          <p className="text-base text-[#D2CFE0]">{t.home.pillarsSub}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {t.home.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx]
            return (
              <Link
                key={pillar.to}
                to={pillar.to}
                className="group flex h-full flex-col justify-between gap-6 rounded-xl border border-[#33255B] bg-[#1B1035] p-6 transition-colors duration-200 hover:border-[#E8A33D]/80 hover:bg-[#221542]"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-sm font-bold text-[#E8A33D] tabular-nums">
                      {pillar.num}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#33255B] bg-[#0C081A] text-[#E8A33D]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="font-heading text-xl font-bold text-[#F8F7FB] transition-colors duration-200 group-hover:text-[#F5BE62]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#D2CFE0]">{pillar.desc}</p>
                </div>

                <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#E8A33D] transition-colors duration-200 group-hover:text-[#F5BE62]">
                  <span>{t.common.explore}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            )
          })}
        </div>
      </section>

      {/* FEATURED SHOWCASE (ENTERTAINMENT, EDUCATION, SERVICES) */}
      <section className="border-y border-white/10 bg-[#1B1035]/45 py-16 md:py-22">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="flex max-w-2xl flex-col gap-3">
              <p className="text-sm font-semibold text-[#E8A33D]">{t.home.showcaseEyebrow}</p>
              <h2 className="font-heading text-3xl leading-tight font-bold text-[#F8F7FB] sm:text-4xl">
                {t.home.showcaseHeading}
              </h2>
              <p className="text-base text-[#D2CFE0]">{t.home.showcaseSub}</p>
            </div>

            <Link
              to="/universe/"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#E8A33D] whitespace-nowrap transition-colors duration-200 hover:text-[#F5BE62]"
            >
              <span>{t.common.exploreUniverse}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {t.home.showcaseCards.map((card, idx) => {
              const img = SHOWCASE_IMAGES[idx]
              return (
                <article
                  key={card.to}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#33255B] bg-[#1B1035] transition-colors duration-200 hover:border-[#E8A33D]/70"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0C081A]">
                    <ResilientImage
                      src={img.src}
                      fallbackSrc={img.fallback}
                      alt={img.alt}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B1035] via-transparent to-transparent opacity-80" />
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                    <div className="flex flex-col gap-2.5">
                      <p className="text-xs font-semibold text-[#E8A33D]">{card.meta}</p>
                      <h3 className="font-heading text-xl font-bold text-[#F8F7FB]">
                        {card.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#D2CFE0]">{card.desc}</p>
                    </div>

                    <Link
                      to={card.to}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#E8A33D] transition-colors duration-200 hover:text-[#F5BE62]"
                    >
                      <span>{card.cta}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* FEATURED OFFICIAL YOUTUBE ORIGINALS */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 md:py-22 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-3">
            <p className="text-sm font-semibold text-[#E8A33D]">{t.home.originalsEyebrow}</p>
            <h2 className="font-heading text-3xl leading-tight font-bold text-[#F8F7FB] sm:text-4xl">
              {t.home.originalsHeading}
            </h2>
            <p className="text-base text-[#D2CFE0]">{t.home.originalsSub}</p>
          </div>

          <Link
            to="/entertainment/"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#E8A33D] whitespace-nowrap transition-colors duration-200 hover:text-[#F5BE62]"
          >
            <span>{t.home.originalsAllCta}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredVideos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href={BRAND.socials.youtube.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg bg-[#E8A33D] px-6 py-3 text-sm font-bold text-[#1B1035] whitespace-nowrap transition-colors duration-200 hover:bg-[#F5BE62]"
          >
            <YouTubeIcon className="h-4 w-4 text-[#1B1035]" />
            <span>{t.common.moreVideosCta}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* STUDIO CAPABILITIES PREVIEW */}
      <section className="border-t border-white/10 bg-[#1B1035]/40 py-16 md:py-22">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-stretch gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="overflow-hidden rounded-xl border border-[#33255B] bg-[#0C081A] lg:col-span-5">
            <ResilientImage
              src={MEDIA_ASSETS.postProduction}
              fallbackSrc={MEDIA_ASSETS.fallbackStudio}
              alt="SSRA UNIVERSE studio post-production and color grading suite"
              className="h-72 w-full object-cover lg:h-full"
            />
          </div>

          <div className="flex flex-col justify-center gap-6 lg:col-span-7">
            <div className="flex flex-col gap-3">
              <p className="text-sm font-semibold text-[#E8A33D]">{t.home.servicesEyebrow}</p>
              <h2 className="font-heading text-3xl leading-tight font-bold text-[#F8F7FB] sm:text-4xl">
                {t.home.servicesHeading}
              </h2>
              <p className="max-w-2xl text-base leading-relaxed text-[#D2CFE0]">
                {t.home.servicesDesc}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {t.home.servicesList.map((item) => (
                <Link
                  key={item.title}
                  to={`/contact/?subject=${encodeURIComponent(item.title)}`}
                  className="group rounded-lg border border-[#33255B] bg-[#1B1035] p-5 transition-colors duration-200 hover:border-[#E8A33D]/75"
                >
                  <h3 className="font-heading text-lg font-bold text-[#F8F7FB] transition-colors duration-200 group-hover:text-[#F5BE62]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#D2CFE0]">{item.desc}</p>
                </Link>
              ))}
            </div>

            <div className="pt-2">
              <Link
                to="/services/"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#E8A33D] px-6 py-3 text-sm font-bold text-[#1B1035] whitespace-nowrap transition-colors duration-200 hover:bg-[#F5BE62]"
              >
                <span>{t.common.viewServices}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* OFFICIAL SOCIAL MEDIA & DIRECT CONTACT CTA */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 md:py-22 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Official Social Channels */}
          <div className="flex flex-col justify-between gap-6 rounded-xl border border-[#33255B] bg-[#1B1035] p-8 lg:col-span-7">
            <div className="flex flex-col gap-3">
              <p className="text-sm font-semibold text-[#E8A33D]">{t.home.socialEyebrow}</p>
              <h2 className="font-heading text-2xl font-bold text-[#F8F7FB] sm:text-3xl">
                {t.home.socialHeading}
              </h2>
              <p className="max-w-xl text-base text-[#D2CFE0]">{t.home.socialDesc}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={BRAND.socials.youtube.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg border border-[#33255B] bg-[#0C081A] px-5 py-2.5 text-sm font-semibold text-[#F8F7FB] whitespace-nowrap transition-colors duration-200 hover:border-[#E63946] hover:text-[#F5BE62]"
              >
                <YouTubeIcon className="h-4 w-4 text-[#E63946]" />
                <span>YouTube · {BRAND.socials.youtube.handle}</span>
              </a>

              <a
                href={BRAND.socials.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg border border-[#33255B] bg-[#0C081A] px-5 py-2.5 text-sm font-semibold text-[#F8F7FB] whitespace-nowrap transition-colors duration-200 hover:border-[#E8A33D] hover:text-[#F5BE62]"
              >
                <InstagramIcon className="h-4 w-4 text-[#E8A33D]" />
                <span>Instagram · {BRAND.socials.instagram.handle}</span>
              </a>

              <a
                href={BRAND.socials.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg border border-[#33255B] bg-[#0C081A] px-5 py-2.5 text-sm font-semibold text-[#F8F7FB] whitespace-nowrap transition-colors duration-200 hover:border-[#E8A33D] hover:text-[#F5BE62]"
              >
                <FacebookIcon className="h-4 w-4 text-[#E8A33D]" />
                <span>Facebook · {BRAND.socials.facebook.handle}</span>
              </a>
            </div>
          </div>

          {/* Contact CTA */}
          <div className="flex flex-col justify-between gap-6 rounded-xl border border-[#E8A33D]/55 bg-[#1B1035] p-8 lg:col-span-5">
            <div className="flex flex-col gap-3">
              <p className="text-sm font-semibold text-[#E8A33D]">{t.home.ctaEyebrow}</p>
              <h2 className="font-heading text-2xl font-bold text-[#F8F7FB]">
                {t.home.ctaHeading}
              </h2>
              <p className="text-sm leading-relaxed text-[#D2CFE0]">{t.home.ctaDesc}</p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/contact/"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#E8A33D] px-6 py-3 text-sm font-bold text-[#1B1035] whitespace-nowrap transition-colors duration-200 hover:bg-[#F5BE62]"
              >
                <span>{t.common.contactStudio}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href={`mailto:${BRAND.email}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#E8A33D] hover:text-[#F5BE62]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{BRAND.email}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
