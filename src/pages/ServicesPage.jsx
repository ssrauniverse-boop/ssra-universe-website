import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Code2, Lock, Sparkles } from 'lucide-react'
import { MEDIA_ASSETS, OFFICIAL_VIDEOS } from '../data/siteConfig'
import { useLanguage } from '../context/useLanguage'
import { usePageSeo } from '../hooks/usePageSeo'
import { EditorialImageCard } from '../components/EditorialImageCard'
import { ResilientImage } from '../components/ResilientImage'
import { VideoCard } from '../components/VideoCard'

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

const PORTFOLIO_FILTER_KEYS = [
  'all',
  'cinematic',
  'creativeMedia',
  'aiVisual',
  'digitalContent',
  'storytelling',
  'socialMedia',
  'educational',
]

export function ServicesPage() {
  usePageSeo('services')
  const { t } = useLanguage()
  const [selectedServiceFilter, setSelectedServiceFilter] = useState('all')

  const filteredProjects =
    selectedServiceFilter === 'all'
      ? OFFICIAL_VIDEOS
      : OFFICIAL_VIDEOS.filter((v) => v.serviceKey === selectedServiceFilter)

  return (
    <>
      {/* STUDIO HERO */}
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

      {/* ALL NINE ACCURATE SSRA UNIVERSE SERVICES — IMAGE-LED CARDS */}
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
                to={`/contact?subject=${encodeURIComponent(service.title)}`}
                actionLabel={t.common.enquireNow}
              />
            )
          })}
        </div>
      </section>

      {/* VERIFIED STUDIO WORK CATEGORISED BY EXACT SERVICE */}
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

            {/* Interactive category filter bar so projects stay accurately separated by service */}
            <div
              role="group"
              aria-label={t.services.projectsFilterAria}
              className="flex flex-wrap items-center gap-1.5 rounded-lg border border-[#33255B] bg-[#0C081A] p-1.5"
            >
              {PORTFOLIO_FILTER_KEYS.map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedServiceFilter(key)}
                  aria-pressed={selectedServiceFilter === key}
                  className={`min-h-[38px] cursor-pointer rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-200 ${
                    selectedServiceFilter === key
                      ? 'bg-[#E8A33D] text-[#1B1035]'
                      : 'text-[#D2CFE0] hover:text-[#F8F7FB]'
                  }`}
                >
                  {t.services.projectFilters[key]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((video) => (
              <VideoCard key={video.id} video={video} showEnquireLink />
            ))}
          </div>
        </div>
      </section>

      {/* SOFTWARE & DIGITAL PRODUCTS SHOWCASE (STRICT STATUS LABELS, VIEW ONLY — NO LOGIN / NO ACCESS) */}
      <section className="border-t border-white/10 py-16 md:py-22">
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
            {t.services.softwareProjects.map((project) => {
              const isComingSoon = project.statusType === 'coming_soon'
              return (
                <article
                  key={project.id}
                  className="flex h-full flex-col justify-between gap-6 rounded-xl border border-[#33255B] bg-[#1B1035] p-7 transition-colors duration-200 hover:border-[#E8A33D]/60"
                >
                  <div className="flex flex-col gap-4">
                    {/* Crisp, unmistakable structured status header (zero fake login/dashboard access) */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                      <div className="flex items-center gap-2 text-xs font-bold tracking-wider">
                        {isComingSoon ? (
                          <Sparkles className="h-4 w-4 shrink-0 text-[#E8A33D]" aria-hidden="true" />
                        ) : (
                          <Code2 className="h-4 w-4 shrink-0 text-[#E8A33D]" aria-hidden="true" />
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

                  {/* Honest Coming Soon / Roadmap Enquiry footer — no fake launch or login links */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
                    <span className="text-xs font-semibold tracking-wide text-[#9B96B2]">
                      {project.availabilityNote}
                    </span>

                    <Link
                      to={`/contact?subject=${encodeURIComponent(`${project.title} (${project.statusLabel})`)}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#E8A33D] transition-colors duration-200 hover:text-[#F5BE62]"
                    >
                      <span>{t.services.softwareEnquireBtn}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* DISCIPLINED PRODUCTION WORKFLOW */}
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

      {/* SERVICE ENQUIRY CTA */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 md:py-22 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-[#E8A33D]/55 bg-[#1B1035] p-8 md:flex-row md:items-center md:p-12">
          <div className="flex max-w-xl flex-col gap-2">
            <h2 className="font-heading text-2xl font-bold text-[#F8F7FB] sm:text-3xl">
              {t.services.ctaHeading}
            </h2>
            <p className="text-base text-[#D2CFE0]">{t.services.ctaDesc}</p>
          </div>

          <Link
            to="/contact"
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
