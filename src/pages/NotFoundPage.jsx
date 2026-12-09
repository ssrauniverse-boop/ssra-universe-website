import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { usePageSeo } from '../hooks/usePageSeo'

export function NotFoundPage() {
  usePageSeo('notFound')
  const { t } = useLanguage()

  return (
    <section className="mx-auto flex max-w-[780px] flex-col items-start gap-6 px-4 py-24 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold text-[#E8A33D]">{t.notFound.eyebrow}</p>
      <h1 className="font-heading text-3xl leading-tight font-extrabold text-[#F8F7FB] sm:text-5xl">
        {t.notFound.title}
      </h1>
      <p className="max-w-xl text-base leading-relaxed text-[#D2CFE0]">{t.notFound.desc}</p>

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <Link
          to="/"
          className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#E8A33D] px-6 py-3 text-sm font-bold text-[#1B1035] whitespace-nowrap transition-colors duration-200 hover:bg-[#F5BE62]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t.notFound.backHome}</span>
        </Link>
        <Link
          to="/universe/"
          className="inline-flex min-h-[46px] items-center rounded-lg border border-[#33255B] bg-[#1B1035] px-5 py-3 text-sm font-semibold text-[#F8F7FB] whitespace-nowrap transition-colors duration-200 hover:border-[#E8A33D]"
        >
          {t.nav.universe}
        </Link>
        <Link
          to="/contact/"
          className="inline-flex min-h-[46px] items-center rounded-lg border border-[#33255B] bg-[#1B1035] px-5 py-3 text-sm font-semibold text-[#F8F7FB] whitespace-nowrap transition-colors duration-200 hover:border-[#E8A33D]"
        >
          {t.nav.contact}
        </Link>
      </div>
    </section>
  )
}
