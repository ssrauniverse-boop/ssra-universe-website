import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Layers, MonitorPlay, Palette } from 'lucide-react'
import { MEDIA_ASSETS, OFFICIAL_VIDEOS } from '../data/siteConfig'
import { useLanguage } from '../context/useLanguage'
import { usePageSeo } from '../hooks/usePageSeo'
import { ResilientImage } from '../components/ResilientImage'
import { VideoCard } from '../components/VideoCard'

const REALM_IMAGES = [
  { src: MEDIA_ASSETS.heroStage, fallback: MEDIA_ASSETS.fallbackCinema, alt: 'Cinema and filmmaking soundstage' },
  { src: MEDIA_ASSETS.educationStudio, fallback: MEDIA_ASSETS.fallbackEducation, alt: 'Creative storytelling desk and storyboards' },
  { src: MEDIA_ASSETS.tamilHeritage, fallback: MEDIA_ASSETS.fallbackTemple, alt: 'Tamil culture and temple heritage at twilight' },
]

const MIDDLE_ICONS = [MonitorPlay, Layers, Palette]

export function UniversePage() {
  usePageSeo('universe')
  const { t } = useLanguage()
  const [filter, setFilter] = useState('all')

  const filteredVideos = OFFICIAL_VIDEOS.filter((video) => {
    if (filter === 'all') return true
    if (filter === 'entertainment') return video.group === 'entertainment'
    return video.group === 'education' || video.group === 'culture'
  })

  const topRealms = t.universe.realms.slice(0, 3)
  const midRealms = t.universe.realms.slice(3, 6)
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

      {/* SEVEN CREATIVE REALMS */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 md:py-22 lg:px-8">
        <div className="mb-12 flex max-w-2xl flex-col gap-2.5">
          <p className="text-sm font-semibold text-[#E8A33D]">{t.universe.realmsEyebrow}</p>
          <h2 className="font-heading text-3xl font-bold text-[#F8F7FB] sm:text-4xl">
            {t.universe.realmsHeading}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {topRealms.map((realm, idx) => {
            const img = REALM_IMAGES[idx]
            return (
              <article
                key={realm.num}
                className="flex h-full flex-col overflow-hidden rounded-xl border border-[#33255B] bg-[#1B1035]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#0C081A]">
                  <ResilientImage
                    src={img.src}
                    fallbackSrc={img.fallback}
                    alt={img.alt}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <span className="font-heading text-sm font-bold text-[#E8A33D] tabular-nums">
                    {realm.num}
                  </span>
                  <h3 className="font-heading text-xl font-bold text-[#F8F7FB]">{realm.title}</h3>
                  <p className="text-sm leading-relaxed text-[#D2CFE0]">{realm.desc}</p>
                </div>
              </article>
            )
          })}

          {midRealms.map((realm, idx) => {
            const Icon = MIDDLE_ICONS[idx]
            return (
              <article
                key={realm.num}
                className="flex h-full flex-col gap-3.5 rounded-xl border border-[#33255B] bg-[#1B1035] p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-heading text-sm font-bold text-[#E8A33D] tabular-nums">
                    {realm.num}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#33255B] bg-[#0C081A] text-[#E8A33D]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="font-heading text-xl font-bold text-[#F8F7FB]">{realm.title}</h3>
                <p className="text-sm leading-relaxed text-[#D2CFE0]">{realm.desc}</p>
              </article>
            )
          })}

          {finalRealm && (
            <article className="flex flex-col items-start justify-between gap-6 rounded-xl border border-[#E8A33D]/55 bg-[#1B1035] p-8 md:col-span-2 md:flex-row md:items-center lg:col-span-3">
              <div className="flex max-w-2xl flex-col gap-2.5">
                <span className="font-heading text-sm font-bold text-[#E8A33D] tabular-nums">
                  {finalRealm.num}
                </span>
                <h3 className="font-heading text-2xl font-bold text-[#F8F7FB]">
                  {finalRealm.title}
                </h3>
                <p className="text-base leading-relaxed text-[#D2CFE0]">{finalRealm.desc}</p>
              </div>
              <Link
                to="/entertainment"
                className="inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-lg bg-[#E8A33D] px-6 py-3 text-sm font-bold text-[#1B1035] whitespace-nowrap transition-colors duration-200 hover:bg-[#F5BE62]"
              >
                <span>{t.common.exploreEntertainment}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          )}
        </div>
      </section>

      {/* OFFICIAL ORIGINALS ARCHIVE (15 VERIFIED YOUTUBE RELEASES) */}
      <section className="border-t border-white/10 bg-[#1B1035]/40 py-16 md:py-22">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="flex max-w-2xl flex-col gap-3">
              <p className="text-sm font-semibold text-[#E8A33D]">{t.universe.catalogEyebrow}</p>
              <h2 className="font-heading text-3xl font-bold text-[#F8F7FB] sm:text-4xl">
                {t.universe.catalogHeading}
              </h2>
              <p className="text-base text-[#D2CFE0]">{t.universe.catalogSub}</p>
            </div>

            {/* Functional interactive filter bar */}
            <div
              role="group"
              aria-label="Filter original releases"
              className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#33255B] bg-[#0C081A] p-1 self-start lg:self-auto"
            >
              {[
                { key: 'all', label: t.common.allFilter },
                { key: 'entertainment', label: t.common.entertainmentFilter },
                { key: 'education', label: t.common.educationFilter },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  aria-pressed={filter === tab.key}
                  className={`min-h-[38px] cursor-pointer rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-200 ${
                    filter === tab.key
                      ? 'bg-[#E8A33D] text-[#1B1035]'
                      : 'text-[#D2CFE0] hover:text-[#F8F7FB]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
