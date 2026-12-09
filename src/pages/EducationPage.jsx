import { Link } from 'react-router-dom'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { BRAND, MEDIA_ASSETS, OFFICIAL_VIDEOS, getVerifiedVideoUrl } from '../data/siteConfig'
import { useLanguage } from '../context/useLanguage'
import { usePageSeo } from '../hooks/usePageSeo'
import { EditorialImageCard } from '../components/EditorialImageCard'
import { ResilientImage } from '../components/ResilientImage'
import { VideoCard } from '../components/VideoCard'
import { YouTubeIcon } from '../components/SocialIcons'

// Seven distinct bespoke images for the 7 Educational Content pillars.
// Only pillars with genuine published public videos link to YouTube; upcoming tracks
// display honest Coming Soon / Enquiry states without fabricating links.
const EDUCATION_MEDIA = [
  {
    src: MEDIA_ASSETS.educationStudio,
    fallback: MEDIA_ASSETS.fallbackEducation,
    alt: 'Editorial desk with educational scripts, storyboards, and open reference books',
    videoId: null,
    upcoming: false,
  },
  {
    src: MEDIA_ASSETS.postProduction,
    fallback: MEDIA_ASSETS.fallbackStudio,
    alt: 'Tamil educational video editing, narration, and subtitle studio suite',
    videoId: null,
    upcoming: true,
  },
  {
    src: MEDIA_ASSETS.tamilHeritage,
    fallback: MEDIA_ASSETS.fallbackTemple,
    alt: 'South Indian temple gopuram at twilight symbolizing Tamil history and culture',
    videoId: 'qKmLiuOseN0',
    upcoming: false,
  },
  {
    src: MEDIA_ASSETS.scienceKnowledge,
    fallback: MEDIA_ASSETS.fallbackEducation,
    alt: 'Educational science study desk with brass armillary sphere, prism, and broadcast microphone',
    videoId: 'X-CGkT4L-B8',
    upcoming: false,
  },
  {
    src: MEDIA_ASSETS.aiVisuals,
    fallback: MEDIA_ASSETS.fallbackStudio,
    alt: 'Technology and AI education visual studio workstation',
    videoId: null,
    upcoming: true,
  },
  {
    src: MEDIA_ASSETS.socialCreative,
    fallback: MEDIA_ASSETS.fallbackEducation,
    alt: 'Useful everyday information short-form visual production desk',
    videoId: '81uU4rmcE4A',
    upcoming: false,
  },
  {
    src: MEDIA_ASSETS.digitalMedia,
    fallback: MEDIA_ASSETS.fallbackStudio,
    alt: 'Informative video content broadcast studio with multi-monitor editing timeline',
    videoId: null,
    upcoming: false,
  },
]

export function EducationPage() {
  usePageSeo('education')
  const { t } = useLanguage()

  const mainTracks = t.education.tracks.slice(0, 6)
  const videoTrack = t.education.tracks[6]
  const videoTrackMedia = EDUCATION_MEDIA[6]
  const educationalVideos = OFFICIAL_VIDEOS.filter(
    (v) => v.group === 'education' || v.group === 'culture'
  )

  return (
    <>
      {/* EDITORIAL HERO */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0">
          <ResilientImage
            src={MEDIA_ASSETS.scienceKnowledge}
            fallbackSrc={MEDIA_ASSETS.fallbackEducation}
            alt="Educational science and Tamil cultural knowledge recording desk"
            loading="eager"
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0C081A]/95 via-[#1B1035]/88 to-[#0C081A]/85" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1280px] px-4 py-16 sm:px-6 md:py-22 lg:px-8">
          <div className="flex max-w-3xl flex-col gap-4">
            <p className="text-sm font-semibold text-[#E8A33D]">{t.education.eyebrow}</p>
            <h1 className="font-heading text-3xl leading-tight font-extrabold text-[#F8F7FB] sm:text-5xl">
              {t.education.title}
            </h1>
            <p className="text-lg leading-relaxed text-[#D2CFE0]">{t.education.intro}</p>
          </div>
        </div>
      </section>

      {/* SEVEN IMAGE-LED EDUCATIONAL CONTENT CARDS */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 md:py-22 lg:px-8">
        <div className="mb-12 flex max-w-2xl flex-col gap-2.5">
          <p className="text-sm font-semibold text-[#E8A33D]">{t.education.tracksEyebrow}</p>
          <h2 className="font-heading text-3xl font-bold text-[#F8F7FB] sm:text-4xl">
            {t.education.tracksHeading}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {mainTracks.map((track, idx) => {
            const media = EDUCATION_MEDIA[idx]
            const verifiedHref = media.videoId ? getVerifiedVideoUrl(media.videoId) : null
            const enquireRoute = `/contact/?subject=${encodeURIComponent(track.title)}`
            const metaLabel = verifiedHref
              ? t.common.verifiedRelease
              : media.upcoming
                ? t.common.comingSoonSeries
                : t.common.educationalEnquiry

            return (
              <EditorialImageCard
                key={track.num}
                num={track.num}
                title={track.title}
                desc={track.desc}
                imageSrc={media.src}
                fallbackSrc={media.fallback}
                imageAlt={media.alt}
                meta={metaLabel}
                href={verifiedHref || undefined}
                to={verifiedHref ? undefined : enquireRoute}
                actionLabel={
                  verifiedHref
                    ? t.common.watchOnYoutube
                    : media.upcoming
                      ? t.common.comingSoonEnquire
                      : t.common.enquireNow
                }
              />
            )
          })}
        </div>

        {/* Seventh Educational Pillar: Informative Video Content (balanced image-led wide feature) */}
        {videoTrack && (
          <article className="mt-8 grid grid-cols-1 items-stretch overflow-hidden rounded-xl border border-[#E8A33D]/55 bg-[#1B1035] lg:grid-cols-12">
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#0C081A] lg:col-span-5 lg:aspect-auto">
              <ResilientImage
                src={videoTrackMedia.src}
                fallbackSrc={videoTrackMedia.fallback}
                alt={videoTrackMedia.alt}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between gap-6 p-8 lg:col-span-7">
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#E8A33D]">
                  <span className="font-heading text-sm font-bold tabular-nums">
                    {videoTrack.num}
                  </span>
                  <span aria-hidden="true" className="text-[#9B96B2]">
                    ·
                  </span>
                  <span>{t.common.educationalEnquiry}</span>
                </div>
                <h3 className="font-heading text-2xl font-bold text-[#F8F7FB] sm:text-3xl">
                  {videoTrack.title}
                </h3>
                <p className="text-base leading-relaxed text-[#D2CFE0]">{videoTrack.desc}</p>
              </div>

              <div>
                <Link
                  to={`/contact/?subject=${encodeURIComponent(videoTrack.title)}`}
                  className="inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-lg bg-[#E8A33D] px-6 py-3 text-sm font-bold text-[#1B1035] whitespace-nowrap transition-colors duration-200 hover:bg-[#F5BE62]"
                >
                  <span>{t.education.ctaBtn}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        )}
      </section>

      {/* PUBLISHED EDUCATIONAL & HERITAGE RELEASES */}
      <section className="border-t border-white/10 bg-[#1B1035]/40 py-16 md:py-22">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex max-w-2xl flex-col gap-3">
            <p className="text-sm font-semibold text-[#E8A33D]">{t.education.featuredEyebrow}</p>
            <h2 className="font-heading text-3xl font-bold text-[#F8F7FB] sm:text-4xl">
              {t.education.featuredHeading}
            </h2>
            <p className="text-base text-[#D2CFE0]">{t.education.featuredSub}</p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {educationalVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <a
              href={BRAND.socials.youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg border border-[#E8A33D]/60 bg-[#1B1035] px-6 py-3 text-sm font-bold text-[#F8F7FB] whitespace-nowrap transition-colors duration-200 hover:border-[#E8A33D] hover:bg-[#26184B]"
            >
              <YouTubeIcon className="h-4 w-4 text-[#E63946]" />
              <span>{t.common.moreVideosCta}</span>
              <ArrowRight className="h-4 w-4 text-[#E8A33D]" aria-hidden="true" />
              <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>
          </div>

          {/* COLLABORATION CTA */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-xl border border-[#33255B] bg-[#1B1035] p-8 md:flex-row md:items-center md:p-10">
            <div className="flex max-w-xl flex-col gap-2">
              <h3 className="font-heading text-2xl font-bold text-[#F8F7FB]">
                {t.education.ctaHeading}
              </h3>
              <p className="text-base text-[#D2CFE0]">{t.education.ctaDesc}</p>
            </div>

            <Link
              to={`/contact/?subject=${encodeURIComponent(t.education.ctaHeading)}`}
              className="inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-lg bg-[#E8A33D] px-6 py-3 text-sm font-bold text-[#1B1035] whitespace-nowrap transition-colors duration-200 hover:bg-[#F5BE62]"
            >
              <span>{t.education.ctaBtn}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
