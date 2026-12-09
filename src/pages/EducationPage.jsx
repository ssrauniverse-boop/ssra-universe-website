import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  Cpu,
  Globe,
  Info,
  Landmark,
  Languages,
} from 'lucide-react'
import { MEDIA_ASSETS, OFFICIAL_VIDEOS } from '../data/siteConfig'
import { useLanguage } from '../context/useLanguage'
import { usePageSeo } from '../hooks/usePageSeo'
import { ResilientImage } from '../components/ResilientImage'
import { VideoCard } from '../components/VideoCard'

const TRACK_ICONS = [BookOpen, Languages, Landmark, Globe, Cpu, Info]

export function EducationPage() {
  usePageSeo('education')
  const { t } = useLanguage()

  const mainTracks = t.education.tracks.slice(0, 6)
  const videoTrack = t.education.tracks[6]
  const educationalVideos = OFFICIAL_VIDEOS.filter(
    (v) => v.group === 'education' || v.group === 'culture'
  )

  return (
    <>
      {/* EDITORIAL HERO */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0">
          <ResilientImage
            src={MEDIA_ASSETS.educationStudio}
            fallbackSrc={MEDIA_ASSETS.fallbackEducation}
            alt="Editorial creative study desk with storyboards and books"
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

      {/* SEVEN PILLARS OF PURPOSEFUL EDUCATION */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 md:py-22 lg:px-8">
        <div className="mb-12 flex max-w-2xl flex-col gap-2.5">
          <p className="text-sm font-semibold text-[#E8A33D]">{t.education.tracksEyebrow}</p>
          <h2 className="font-heading text-3xl font-bold text-[#F8F7FB] sm:text-4xl">
            {t.education.tracksHeading}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {mainTracks.map((track, idx) => {
            const Icon = TRACK_ICONS[idx]
            return (
              <article
                key={track.num}
                className="flex h-full flex-col gap-4 rounded-xl border border-[#33255B] bg-[#1B1035] p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-heading text-sm font-bold text-[#E8A33D] tabular-nums">
                    {track.num}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#33255B] bg-[#0C081A] text-[#E8A33D]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="font-heading text-xl font-bold text-[#F8F7FB]">{track.title}</h3>
                <p className="text-sm leading-relaxed text-[#D2CFE0]">{track.desc}</p>
              </article>
            )
          })}

          {videoTrack && (
            <article className="flex flex-col items-start justify-between gap-6 rounded-xl border border-[#E8A33D]/55 bg-[#1B1035] p-8 md:col-span-2 md:flex-row md:items-center lg:col-span-3">
              <div className="flex max-w-2xl flex-col gap-2.5">
                <span className="font-heading text-sm font-bold text-[#E8A33D] tabular-nums">
                  {videoTrack.num}
                </span>
                <h3 className="font-heading text-2xl font-bold text-[#F8F7FB]">
                  {videoTrack.title}
                </h3>
                <p className="text-base leading-relaxed text-[#D2CFE0]">{videoTrack.desc}</p>
              </div>
              <Link
                to="/contact"
                className="inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-lg bg-[#E8A33D] px-6 py-3 text-sm font-bold text-[#1B1035] whitespace-nowrap transition-colors duration-200 hover:bg-[#F5BE62]"
              >
                <span>{t.education.ctaBtn}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          )}
        </div>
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

          {/* COLLABORATION CTA */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-xl border border-[#33255B] bg-[#1B1035] p-8 md:flex-row md:items-center md:p-10">
            <div className="flex max-w-xl flex-col gap-2">
              <h3 className="font-heading text-2xl font-bold text-[#F8F7FB]">
                {t.education.ctaHeading}
              </h3>
              <p className="text-base text-[#D2CFE0]">{t.education.ctaDesc}</p>
            </div>

            <Link
              to="/contact"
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
