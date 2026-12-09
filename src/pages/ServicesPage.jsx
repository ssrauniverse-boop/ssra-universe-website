import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Code2, ExternalLink, Lock, Sparkles } from 'lucide-react'
import { BRAND, MEDIA_ASSETS, OFFICIAL_VIDEOS } from '../data/siteConfig'
import { useLanguage } from '../context/useLanguage'
import { usePageSeo } from '../hooks/usePageSeo'
import { EditorialImageCard } from '../components/EditorialImageCard'
import { ResilientImage } from '../components/ResilientImage'
import { VideoCard } from '../components/VideoCard'
import { YouTubeIcon } from '../components/SocialIcons'

// Four bespoke conceptual studio visuals for Software & Digital Development
const SOFTWARE_MEDIA = [
  {
    src: MEDIA_ASSETS.softwareContentHub,
    fallback: MEDIA_ASSETS.fallbackStudio,
    alt: 'SSRA Content Master AI Hub modular studio concept visual',
  },
  {
    src: MEDIA_ASSETS.softwareSellerPro,
    fallback: MEDIA_ASSETS.fallbackStudio,
    alt: 'AI Seller Pro digital commerce automation concept visual',
  },
  {
    src: MEDIA_ASSETS.softwareAlgoTrading,
    fallback: MEDIA_ASSETS.fallbackStudio,
    alt: 'SSRA Personal Algo Trading quantitative analysis concept visual',
  },
  {
    src: MEDIA_ASSETS.softwareFutureAutomation,
    fallback: MEDIA_ASSETS.fallbackStudio,
    alt: 'Future Software and Automation Projects precision kinetic concept visual',
  },
]

// Nine distinct bespoke images matching the 9 exact SSRA UNIVERSE services (zero repeats)
const SERVICE_MEDIA = [
  {
    key: 'cinematic',
    src: MEDIA_ASSETS.heroStage,
    fallback: MEDIA_ASSETS.fallbackCinema,
    alt: 'Cinematic video production soundstage with dramatic lighting and cinema camera',
  },
  {
    key: 'creativeMedia',
    src: MEDIA_ASSETS.animationStudio,
    fallback: MEDIA_ASSETS.fallbackStudio,
    alt: 'Creative media production and 3D character visual workstation',
  },
  {
    key: 'aiVisual',
    src: MEDIA_ASSETS.aiVisuals,
    fallback: MEDIA_ASSETS.fallbackStudio,
    alt: 'AI-assisted visual storytelling and neural storyboard studio display',
  },
  {
    key: 'commercial',
    src: MEDIA_ASSETS.commercialShoot,
    fallback: MEDIA_ASSETS.fallbackCinema,
    alt: 'Commercial and promotional product and architectural video production set',
  },
  {
    key: 'digitalContent',
    src: MEDIA_ASSETS.digitalMedia,
    fallback: MEDIA_ASSETS.fallbackStudio,
    alt: 'Digital content creation broadcast desk for YouTube, Instagram, and Facebook',
  },
  {
    key: 'storytelling',
    src: MEDIA_ASSETS.educationStudio,
    fallback: MEDIA_ASSETS.fallbackEducation,
    alt: 'Storytelling and creative development scripts, notebooks, and storyboards',
  },
  {
    key: 'socialMedia',
    src: MEDIA_ASSETS.socialCreative,
    fallback: MEDIA_ASSETS.fallbackStudio,
    alt: 'Social media creative content short-form vertical editing and campaign studio',
  },
  {
    key: 'postProduction',
    src: MEDIA_ASSETS.postProduction,
    fallback: MEDIA_ASSETS.fallbackStudio,
    alt: 'Edit and post-production color grading, sound design, and subtitle suite',
  },
  {
    key: 'educational',
    src: MEDIA_ASSETS.scienceKnowledge,
    fallback: MEDIA_ASSETS.fallbackEducation,
    alt: 'Educational content production desk with science instruments, books, and studio microphone',
  },
]

const PORTFOLIO_CATEGORY_KEYS = [
  'all',
  'cinematicMythological',
  'tamilEducation',
  'scienceTech',
  'entertainmentComedy',
  'commercialPromo',
  'creativeMedia',
]

export function ServicesPage() {
  usePageSeo('services')
  const { t } = useLanguage()
  const [selectedCategory, setSelectedCategory] = useState('all')

  const filteredProjects =
    selectedCategory === 'all'
      ? OFFICIAL_VIDEOS
      : OFFICIAL_VIDEOS.filter((v) => v.portfolioCategory === selectedCategory)

  return (
    <>
      {/* 1. SERVICES HERO */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0">
          <ResilientImage
            src={MEDIA_ASSETS.postProduction}
            fallbackSrc={MEDIA_ASSETS.fallbackStudio}
            alt="SSRA UNIVERSE post-production and color grading studio"
            loading="eager"
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0C081A]/95 via-[#1B1035]/88 to-[#0C081A]/85" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1280px] px-4 py-16 sm:px-6 md:py-22 lg:px-8">
          <div className="flex max-w-3xl flex-col gap-4">
            <p className="text-sm font-semibold text-[#E8A33D]">{t.services.eyebrow}</p>
            <h1 className="font-heading text-3xl leading-tight font-extrabold text-[#F8F7FB] sm:text-5xl">
              {t.services.title}
            </h1>
            <p className="text-lg leading-relaxed text-[#D2CFE0]">{t.services.intro}</p>
          </div>
        </div>
      </section>

      {/* 2. FEATURED SOFTWARE & DIGITAL DEVELOPMENT (IMMEDIATELY AFTER HERO) */}
      <section className="border-b border-white/10 bg-[#1B1035]/35 py-16 md:py-22">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex max-w-3xl flex-col gap-3">
            <p className="text-sm font-semibold text-[#E8A33D]">{t.services.softwareEyebrow}</p>
            <h2 className="font-heading text-3xl font-bold text-[#F8F7FB] sm:text-4xl">
              {t.services.softwareHeading}
            </h2>
            <p className="text-base leading-relaxed text-[#D2CFE0]">{t.services.softwareSub}</p>
            <p className="text-xs font-semibold tracking-wide text-[#9B96B2]">
              {t.services.softwareGlobalNotice}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {t.services.softwareProjects.map((project, idx) => {
              const isComingSoon = project.statusType === 'coming_soon'
              const media = SOFTWARE_MEDIA[idx]
              return (
                <article
                  key={project.id}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#33255B] bg-[#1B1035] transition-colors duration-200 hover:border-[#E8A33D]/70"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0C081A]">
                    <ResilientImage
                      src={media.src}
                      fallbackSrc={media.fallback}
                      alt={media.alt}
                      fallbackLabel={project.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B1035]/85 via-transparent to-transparent" />
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-7">
                    <div className="flex flex-col gap-4">
                      {/* Clear, honest development status & view-only access notice */}
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3.5">
                        <div className="flex items-center gap-2 text-xs font-bold tracking-wider">
                          {isComingSoon ? (
                            <Sparkles
                              className="h-4 w-4 shrink-0 text-[#F5BE62]"
                              aria-hidden="true"
                            />
                          ) : (
                            <Code2
                              className="h-4 w-4 shrink-0 text-[#E8A33D]"
                              aria-hidden="true"
                            />
                          )}
                          <span className={isComingSoon ? 'text-[#F5BE62]' : 'text-[#E8A33D]'}>
                            {project.statusLabel}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#D2CFE0]">
                          <Lock className="h-3.5 w-3.5 shrink-0 text-[#9B96B2]" aria-hidden="true" />
                          <span>{project.accessLabel}</span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-2">
                        <p className="text-xs font-medium text-[#9B96B2]">{project.category}</p>
                        <h3 className="font-heading text-2xl font-bold text-[#F8F7FB]">
                          {project.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#D2CFE0]">{project.desc}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
                      <span className="text-xs font-semibold tracking-wide text-[#9B96B2]">
                        {project.availabilityNote}
                      </span>

                      <Link
                        to={`/contact/?subject=${encodeURIComponent(`${project.title} (${project.statusLabel})`)}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#E8A33D] transition-colors duration-200 hover:text-[#F5BE62]"
                      >
                        <span>{t.services.softwareEnquireBtn}</span>
                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* 3. ALL NINE SERVICES — IMAGE-LED PREMIUM LAYOUT */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 md:py-22 lg:px-8">
        <div className="mb-12 flex max-w-2xl flex-col gap-2.5">
          <p className="text-sm font-semibold text-[#E8A33D]">{t.services.gridEyebrow}</p>
          <h2 className="font-heading text-3xl font-bold text-[#F8F7FB] sm:text-4xl">
            {t.services.gridHeading}
          </h2>
          <p className="text-base text-[#D2CFE0]">{t.services.gridSub}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {t.services.services.map((service, idx) => {
            const media = SERVICE_MEDIA[idx]
            return (
              <EditorialImageCard
                key={service.num}
                num={service.num}
                title={service.title}
                desc={service.desc}
                imageSrc={media.src}
                fallbackSrc={media.fallback}
                imageAlt={media.alt}
                to={`/contact/?subject=${encodeURIComponent(service.title)}`}
                actionLabel={t.common.enquireNow}
              />
            )
          })}
        </div>
      </section>

      {/* 4. PORTFOLIO & GENUINE VIDEO SHOWCASE (ALL CATEGORIES + MORE VIDEOS BUTTON) */}
      <section className="border-t border-white/10 bg-[#1B1035]/40 py-16 md:py-22">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-6">
            <div className="flex max-w-2xl flex-col gap-2.5">
              <p className="text-sm font-semibold text-[#E8A33D]">{t.services.projectsEyebrow}</p>
              <h2 className="font-heading text-3xl font-bold text-[#F8F7FB] sm:text-4xl">
                {t.services.projectsHeading}
              </h2>
              <p className="text-base text-[#D2CFE0]">{t.services.projectsSub}</p>
            </div>

            {/* Interactive category filter bar across All Categories + 6 authentic portfolio categories */}
            <div
              role="group"
              aria-label={t.services.projectsFilterAria}
              className="flex flex-wrap items-center gap-1.5 rounded-lg border border-[#33255B] bg-[#0C081A] p-1.5"
            >
              {PORTFOLIO_CATEGORY_KEYS.map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedCategory(key)}
                  aria-pressed={selectedCategory === key}
                  className={`min-h-[38px] cursor-pointer rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-200 ${
                    selectedCategory === key
                      ? 'bg-[#E8A33D] text-[#1B1035]'
                      : 'text-[#D2CFE0] hover:text-[#F8F7FB]'
                  }`}
                >
                  {t.services.projectFilters[key]}
                </button>
              ))}
            </div>
          </div>

          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((video) => (
                <VideoCard key={video.id} video={video} showEnquireLink />
              ))}
            </div>
          ) : (
            /* Honest Coming Soon / Enquiry state for unpublished Commercial & Promotional samples */
            <article className="grid grid-cols-1 items-stretch overflow-hidden rounded-xl border border-[#E8A33D]/55 bg-[#1B1035] lg:grid-cols-12">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#0C081A] lg:col-span-5 lg:aspect-auto">
                <ResilientImage
                  src={MEDIA_ASSETS.commercialShoot}
                  fallbackSrc={MEDIA_ASSETS.fallbackCinema}
                  alt="Commercial and promotional studio film production set"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-between gap-6 p-8 lg:col-span-7">
                <div className="flex flex-col gap-3">
                  <p className="text-xs font-bold tracking-wider text-[#E8A33D]">
                    {t.common.comingSoonSeries}
                  </p>
                  <h3 className="font-heading text-2xl font-bold text-[#F8F7FB]">
                    {t.services.commercialEmptyTitle}
                  </h3>
                  <p className="text-base leading-relaxed text-[#D2CFE0]">
                    {t.services.commercialEmptyDesc}
                  </p>
                </div>
                <div>
                  <Link
                    to={`/contact/?subject=${encodeURIComponent('Commercial & Promotional Video Creation')}`}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#E8A33D] px-6 py-3 text-sm font-bold text-[#1B1035] whitespace-nowrap transition-colors duration-200 hover:bg-[#F5BE62]"
                  >
                    <span>{t.services.commercialEmptyBtn}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          )}

          {/* MORE VIDEOS BUTTON — DIRECT LINK TO OFFICIAL SSRA UNIVERSE YOUTUBE CHANNEL */}
          <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-xl border border-[#33255B] bg-[#1B1035] p-6 sm:flex-row sm:p-8">
            <div className="flex flex-col gap-1 text-center sm:text-left">
              <p className="font-heading text-lg font-bold text-[#F8F7FB]">
                {t.common.moreVideosHeading}
              </p>
              <p className="text-sm text-[#D2CFE0]">{t.common.moreVideosSub}</p>
            </div>

            <a
              href={BRAND.socials.youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] shrink-0 items-center gap-2.5 rounded-lg bg-[#E8A33D] px-6 py-3 text-sm font-bold text-[#1B1035] whitespace-nowrap transition-colors duration-200 hover:bg-[#F5BE62]"
            >
              <YouTubeIcon className="h-4 w-4 text-[#1B1035]" />
              <span>{t.common.moreVideosCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 5. DISCIPLINED PRODUCTION WORKFLOW */}
      <section className="border-y border-white/10 bg-[#1B1035]/45 py-16 md:py-22">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex max-w-2xl flex-col gap-2.5">
            <p className="text-sm font-semibold text-[#E8A33D]">{t.services.processEyebrow}</p>
            <h2 className="font-heading text-3xl font-bold text-[#F8F7FB] sm:text-4xl">
              {t.services.processHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {t.services.processSteps.map((step) => (
              <article
                key={step.num}
                className="flex flex-col gap-3 rounded-xl border border-[#33255B] bg-[#0C081A] p-7"
              >
                <span className="font-heading text-sm font-bold text-[#E8A33D] tabular-nums">
                  {step.num}
                </span>
                <h3 className="font-heading text-xl font-bold text-[#F8F7FB]">{step.title}</h3>
                <p className="text-sm leading-relaxed text-[#D2CFE0]">{step.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SERVICE ENQUIRY CTA */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 md:py-22 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-[#E8A33D]/55 bg-[#1B1035] p-8 md:flex-row md:items-center md:p-12">
          <div className="flex max-w-xl flex-col gap-2">
            <h2 className="font-heading text-2xl font-bold text-[#F8F7FB] sm:text-3xl">
              {t.services.ctaHeading}
            </h2>
            <p className="text-base text-[#D2CFE0]">{t.services.ctaDesc}</p>
          </div>

          <Link
            to="/contact/"
            className="inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-lg bg-[#E8A33D] px-6 py-3 text-sm font-bold text-[#1B1035] whitespace-nowrap transition-colors duration-200 hover:bg-[#F5BE62]"
          >
            <span>{t.services.ctaBtn}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  )
}
