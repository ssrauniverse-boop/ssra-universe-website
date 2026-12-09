import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { MEDIA_ASSETS } from '../data/siteConfig'
import { useLanguage } from '../context/useLanguage'
import { usePageSeo } from '../hooks/usePageSeo'
import { ResilientImage } from '../components/ResilientImage'

export function ServicesPage() {
  usePageSeo('services')
  const { t } = useLanguage()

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

      {/* NINE GENUINE CREATIVE & PRODUCTION SERVICES */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 md:py-22 lg:px-8">
        <div className="mb-12 flex max-w-2xl flex-col gap-2.5">
          <p className="text-sm font-semibold text-[#E8A33D]">{t.services.gridEyebrow}</p>
          <h2 className="font-heading text-3xl font-bold text-[#F8F7FB] sm:text-4xl">
            {t.services.gridHeading}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {t.services.services.map((service) => (
            <article
              key={service.num}
              className="flex h-full flex-col justify-between gap-6 rounded-xl border border-[#33255B] bg-[#1B1035] p-6 transition-colors duration-200 hover:border-[#E8A33D]/70"
            >
              <div className="flex flex-col gap-3">
                <span className="font-heading text-sm font-bold text-[#E8A33D] tabular-nums">
                  {service.num}
                </span>
                <h3 className="font-heading text-xl font-bold text-[#F8F7FB]">{service.title}</h3>
                <p className="text-sm leading-relaxed text-[#D2CFE0]">{service.desc}</p>
              </div>

              <div className="border-t border-white/10 pt-4">
                <Link
                  to={`/contact?subject=${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#E8A33D] transition-colors duration-200 hover:text-[#F5BE62]"
                >
                  <span>{t.common.enquireNow}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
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
