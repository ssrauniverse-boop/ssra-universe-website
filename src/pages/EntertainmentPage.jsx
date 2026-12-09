import { Camera, Clapperboard, Film, Smile, Tv, Video } from 'lucide-react'
import { BRAND, MEDIA_ASSETS, OFFICIAL_VIDEOS } from '../data/siteConfig'
import { useLanguage } from '../context/useLanguage'
import { usePageSeo } from '../hooks/usePageSeo'
import { ResilientImage } from '../components/ResilientImage'
import { VideoCard } from '../components/VideoCard'
import { YouTubeIcon } from '../components/SocialIcons'

const CATEGORY_ICONS = [Film, Tv, Smile, Clapperboard, Camera, Video]

export function EntertainmentPage() {
  usePageSeo('entertainment')
  const { t } = useLanguage()

  const entertainmentVideos = OFFICIAL_VIDEOS.filter((v) => v.group === 'entertainment')

  return (
    <>
      {/* CINEMATIC HERO */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0">
          <ResilientImage
            src={MEDIA_ASSETS.heroStage}
            fallbackSrc={MEDIA_ASSETS.fallbackCinema}
            alt="SSRA UNIVERSE cinema soundstage"
            loading="eager"
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0C081A]/95 via-[#1B1035]/85 to-[#0C081A]/85" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1280px] px-4 py-16 sm:px-6 md:py-22 lg:px-8">
          <div className="flex max-w-3xl flex-col gap-4">
            <p className="text-sm font-semibold text-[#E8A33D]">{t.entertainment.eyebrow}</p>
            <h1 className="font-heading text-3xl leading-tight font-extrabold text-[#F8F7FB] sm:text-5xl">
              {t.entertainment.title}
            </h1>
            <p className="text-lg leading-relaxed text-[#D2CFE0]">{t.entertainment.intro}</p>
          </div>
        </div>
      </section>

      {/* SIX ENTERTAINMENT FORMATS */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 md:py-22 lg:px-8">
        <div className="mb-12 flex max-w-2xl flex-col gap-2.5">
          <p className="text-sm font-semibold text-[#E8A33D]">
            {t.entertainment.categoriesEyebrow}
          </p>
          <h2 className="font-heading text-3xl font-bold text-[#F8F7FB] sm:text-4xl">
            {t.entertainment.categoriesHeading}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {t.entertainment.categories.map((item, idx) => {
            const Icon = CATEGORY_ICONS[idx]
            return (
              <article
                key={item.num}
                className="flex h-full flex-col gap-4 rounded-xl border border-[#33255B] bg-[#1B1035] p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-heading text-sm font-bold text-[#E8A33D] tabular-nums">
                    {item.num}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#33255B] bg-[#0C081A] text-[#E8A33D]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="font-heading text-xl font-bold text-[#F8F7FB]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#D2CFE0]">{item.desc}</p>
              </article>
            )
          })}
        </div>
      </section>

      {/* VERIFIED ENTERTAINMENT RELEASES ON YOUTUBE */}
      <section className="border-t border-white/10 bg-[#1B1035]/40 py-16 md:py-22">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex max-w-2xl flex-col gap-3">
            <p className="text-sm font-semibold text-[#E8A33D]">{t.entertainment.watchEyebrow}</p>
            <h2 className="font-heading text-3xl font-bold text-[#F8F7FB] sm:text-4xl">
              {t.entertainment.watchHeading}
            </h2>
            <p className="text-base text-[#D2CFE0]">{t.entertainment.watchSub}</p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {entertainmentVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>

          {/* OFFICIAL YOUTUBE BANNER */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-xl border border-[#E8A33D]/55 bg-[#1B1035] p-8 md:flex-row md:items-center md:p-10">
            <div className="flex max-w-xl flex-col gap-2">
              <h3 className="font-heading text-2xl font-bold text-[#F8F7FB]">
                {t.entertainment.ctaTitle}
              </h3>
              <p className="text-base text-[#D2CFE0]">{t.entertainment.ctaDesc}</p>
            </div>

            <a
              href={BRAND.socials.youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] shrink-0 items-center gap-2.5 rounded-lg bg-[#E63946] px-6 py-3 text-sm font-bold text-white whitespace-nowrap transition-colors duration-200 hover:bg-[#d32f3c]"
            >
              <YouTubeIcon className="h-5 w-5" />
              <span>{t.common.visitYoutube}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
