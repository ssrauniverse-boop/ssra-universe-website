import { Link } from 'react-router-dom'
import { Mail } from 'lucide-react'
import { BRAND } from '../data/siteConfig'
import { useLanguage } from '../context/useLanguage'
import { usePageSeo } from '../hooks/usePageSeo'

export function PrivacyPage() {
  usePageSeo('privacy')
  const { t } = useLanguage()

  return (
    <>
      {/* HERO */}
      <section className="border-b border-white/10 bg-[#1B1035] py-16 md:py-22">
        <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4">
            <p className="text-sm font-semibold text-[#E8A33D]">{t.privacy.eyebrow}</p>
            <h1 className="font-heading text-3xl leading-tight font-extrabold text-[#F8F7FB] sm:text-5xl">
              {t.privacy.title}
            </h1>
            <p className="text-lg leading-relaxed text-[#D2CFE0]">{t.privacy.intro}</p>
            <p className="text-xs font-medium text-[#9B96B2]">{t.privacy.effectiveLabel}</p>
          </div>
        </div>
      </section>

      {/* EIGHT TRANSPARENT PRIVACY SECTIONS */}
      <section className="mx-auto max-w-[920px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6">
          {t.privacy.sections.map((section) => (
            <article
              key={section.num}
              className="flex flex-col gap-3 rounded-xl border border-[#33255B] bg-[#1B1035] p-6 sm:p-8"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-heading text-sm font-bold text-[#E8A33D] tabular-nums">
                  {section.num}
                </span>
                <h2 className="font-heading text-xl font-bold text-[#F8F7FB] sm:text-2xl">
                  {section.title}
                </h2>
              </div>
              <p className="text-base leading-relaxed text-[#D2CFE0]">{section.body}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#E8A33D]/45 bg-[#1B1035] p-6">
          <a
            href={`mailto:${BRAND.email}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#E8A33D] hover:text-[#F5BE62]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>{BRAND.email}</span>
          </a>
          <Link
            to="/contact/"
            className="text-sm font-semibold text-[#F8F7FB] underline decoration-[#E8A33D] underline-offset-4 hover:text-[#F5BE62]"
          >
            {t.nav.contact}
          </Link>
        </div>
      </section>
    </>
  )
}
