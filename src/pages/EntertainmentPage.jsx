import { ArrowRight, ExternalLink } from 'lucide-react'
import { BRAND, MEDIA_ASSETS, OFFICIAL_VIDEOS, getVerifiedVideoUrl } from '../data/siteConfig'
import { useLanguage } from '../context/useLanguage'
import { usePageSeo } from '../hooks/usePageSeo'
import { EditorialImageCard } from '../components/EditorialImageCard'
import { ResilientImage } from '../components/ResilientImage'
import { VideoCard } from '../components/VideoCard'
import { YouTubeIcon } from '../components/SocialIcons'

// Each Entertainment card uses a distinct studio photograph and either its exact
// verified public YouTube video URL (excluding owner-rejected content) or an honest enquiry route.
const ENTERTAINMENT_MEDIA = [
  {
    src: MEDIA_ASSETS.heroStage,
    fallback: MEDIA_ASSETS.fallbackCinema,
    alt: 'Original short film soundstage and cinema camera rig',
    videoId: 'gPUSsYMMRDg',
  },
  {
    src: MEDIA_ASSETS.digitalMedia,
    fallback: MEDIA_ASSETS.fallbackStudio,
    alt: 'Digital entertainment series studio broadcast desk',
    videoId: 'sIoC3AFwv4A',
  },
  {
    src: MEDIA_ASSETS.animationStudio,
    fallback: MEDIA_ASSETS.fallbackCinema,
    alt: 'Tamil 3D animation comedy and family entertainment studio workstation',
    videoId: '4Ews2LB-vhY',
  },
  {
    src: MEDIA_ASSETS.tamilHeritage,
    fallback: MEDIA_ASSETS.fallbackTemple,
    alt: 'Atmospheric Tamil architectural silhouette for cinematic storytelling',
    videoId: 'ugiAFOBcwRc',
  },
  {
    src: MEDIA_ASSETS.commercialShoot,
    fallback: MEDIA_ASSETS.fallbackStudio,
    alt: 'Behind-the-scenes studio camera crew and precision lighting setup',
    videoId: null,
  },
  {
    src: MEDIA_ASSETS.aiVisuals,
    fallback: MEDIA_ASSETS.fallbackCinema,
    alt: 'Creative visual productions and cinematic concept storyboard display',
    videoId: '7tpjJ0VIuTI',
  },
]

export function EntertainmentPage() {
  usePageSeo('entertainment')
  const { t } = useLanguage()

  const entertainmentVideos = OFFICIAL_VIDEOS.filter(
    (v) => v.group === 'entertainment' || v.group === 'culture'
  )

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

      {/* SIX IMAGE-LED ENTERTAINMENT CARDS */}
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
            const media = ENTERTAINMENT_MEDIA[idx]
            const verifiedHref = media.videoId ? getVerifiedVideoUrl(media.videoId) : null
            const enquireRoute = `/contact/?subject=${encodeURIComponent(item.title)}`

            return (
              <EditorialImageCard
                key={item.num}
                num={item.num}
                title={item.title}
                desc={item.desc}
                imageSrc={media.src}
                fallbackSrc={media.fallback}
                imageAlt={media.alt}
                meta={verifiedHref ? t.common.verifiedRelease : t.common.productionEnquiry}
                href={verifiedHref || undefined}
                to={verifiedHref ? undefined : enquireRoute}
                actionLabel={verifiedHref ? t.common.watchOnYoutube : t.common.enquireNow}
              />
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

          {/* MORE VIDEOS ON YOUTUBE BUTTON */}
          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-xl border border-[#E8A33D]/55 bg-[#1B1035] p-8 md:flex-row md:items-center md:p-10">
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
              className="inline-flex min-h-[48px] shrink-0 items-center gap-2.5 rounded-lg bg-[#E8A33D] px-6 py-3 text-sm font-bold text-[#1B1035] whitespace-nowrap transition-colors duration-200 hover:bg-[#F5BE62]"
            >
              <YouTubeIcon className="h-5 w-5 text-[#1B1035]" />
              <span>{t.common.moreVideosCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
