import { Link } from 'react-router-dom'
import { ArrowRight, Compass, Feather, Lightbulb, ShieldCheck } from 'lucide-react'
import { BRAND } from '../data/siteConfig'
import { useLanguage } from '../context/useLanguage'
import { usePageSeo } from '../hooks/usePageSeo'

const PRINCIPLE_ICONS = [Feather, ShieldCheck, Lightbulb, Compass]

export function AboutPage() {
  usePageSeo('about')
  const { t } = useLanguage()

  return (
    <>
      {/* PAGE HERO */}
      <section className="border-b border-white/10 bg-[#1B1035] py-16 md:py-22">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="flex flex-col gap-5 lg:col-span-8">
            <p className="text-sm font-semibold text-[#E8A33D]">{t.about.eyebrow}</p>
            <h1 className="font-heading text-3xl leading-tight font-extrabold text-[#F8F7FB] sm:text-5xl">
              {t.about.title}
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-[#D2CFE0]">{t.about.intro}</p>
            <p className="text-xs font-semibold tracking-[0.16em] text-[#E8A33D]">
              {BRAND.tagline}
            </p>
          </div>

          <div className="flex justify-center lg:col-span-4 lg:justify-end">
            <div className="rounded-full border border-[#E8A33D]/50 bg-[#0C081A] p-3">
              <img
                src={BRAND.logo}
                alt="SSRA UNIVERSE Official Emblem"
                className="h-44 w-44 object-contain sm:h-52 sm:w-52"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* VISION & MISSION */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 md:py-22 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <article className="flex h-full flex-col gap-4 rounded-xl border border-[#33255B] bg-[#1B1035] p-8 md:p-10">
            <span className="font-heading text-sm font-bold text-[#E8A33D] tabular-nums">
              {t.about.visionNum}
            </span>
            <h2 className="font-heading text-2xl font-bold text-[#F8F7FB] sm:text-3xl">
              {t.about.visionTitle}
            </h2>
            <p className="text-base leading-relaxed text-[#D2CFE0]">{t.about.visionDesc}</p>
          </article>

          <article className="flex h-full flex-col gap-4 rounded-xl border border-[#33255B] bg-[#1B1035] p-8 md:p-10">
            <span className="font-heading text-sm font-bold text-[#E8A33D] tabular-nums">
              {t.about.missionNum}
            </span>
            <h2 className="font-heading text-2xl font-bold text-[#F8F7FB] sm:text-3xl">
              {t.about.missionTitle}
            </h2>
            <p className="text-base leading-relaxed text-[#D2CFE0]">{t.about.missionDesc}</p>
          </article>
        </div>
      </section>

      {/* STUDIO ETHOS */}
      <section className="border-y border-white/10 bg-[#1B1035]/45 py-16 md:py-22">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex max-w-2xl flex-col gap-3">
            <p className="text-sm font-semibold text-[#E8A33D]">{t.about.ethosEyebrow}</p>
            <h2 className="font-heading text-3xl font-bold text-[#F8F7FB] sm:text-4xl">
              {t.about.ethosHeading}
            </h2>
            <p className="text-base text-[#D2CFE0]">{t.about.ethosSub}</p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {t.about.principles.map((item, idx) => {
              const Icon = PRINCIPLE_ICONS[idx]
              return (
                <article
                  key={item.num}
                  className="flex h-full flex-col gap-4 rounded-xl border border-[#33255B] bg-[#0C081A] p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-sm font-bold text-[#E8A33D] tabular-nums">
                      {item.num}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#33255B] bg-[#1B1035] text-[#E8A33D]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="font-heading text-xl font-bold text-[#F8F7FB]">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-[#D2CFE0]">{item.desc}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 md:py-22 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-[#E8A33D]/55 bg-[#1B1035] p-8 md:flex-row md:items-center md:p-12">
          <div className="flex max-w-xl flex-col gap-2.5">
            <p className="text-sm font-semibold text-[#E8A33D]">{t.about.ctaEyebrow}</p>
            <h2 className="font-heading text-2xl font-bold text-[#F8F7FB] sm:text-3xl">
              {t.about.ctaHeading}
            </h2>
            <p className="text-base text-[#D2CFE0]">{t.about.ctaDesc}</p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/universe/"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#E8A33D] px-6 py-3 text-sm font-bold text-[#1B1035] whitespace-nowrap transition-colors duration-200 hover:bg-[#F5BE62]"
            >
              <span>{t.about.ctaBtn}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact/"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#33255B] bg-[#0C081A] px-5 py-3 text-sm font-semibold text-[#F8F7FB] whitespace-nowrap transition-colors duration-200 hover:border-[#E8A33D]"
            >
              <span>{t.common.contactStudio}</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
