import { Link } from 'react-router-dom'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { ResilientImage } from './ResilientImage'

export function VideoCard({ video, showEnquireLink = false }) {
  const { lang, t } = useLanguage()
  const category = lang === 'ta' ? video.categoryTa : video.categoryEn
  const youtubeThumb = `https://img.youtube.com/vi/${video.id}/hqdefault.jpg`

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#33255B] bg-[#1B1035] transition-colors duration-200 hover:border-[#E8A33D]/75">
      <a
        href={video.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${video.title} — ${t.common.watchOnYoutube}`}
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A33D]"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0C081A]">
          <ResilientImage
            src={youtubeThumb}
            fallbackSrc={video.fallbackImage}
            alt={video.title}
            fallbackLabel={category}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B1035]/80 via-transparent to-transparent" />
        </div>
      </a>

      <div className="flex flex-1 flex-col justify-between gap-4 p-6">
        <div className="flex flex-col gap-2">
          <p className="text-xs font-semibold text-[#E8A33D]">{category}</p>
          <a
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A33D]"
          >
            <h3 className="font-heading text-lg leading-snug font-bold text-[#F8F7FB] transition-colors duration-200 group-hover:text-[#F5BE62]">
              {video.title}
            </h3>
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <a
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E8A33D] transition-colors duration-200 hover:text-[#F5BE62]"
          >
            <span>{t.common.watchOnYoutube}</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>

          {showEnquireLink && (
            <Link
              to={`/contact/?subject=${encodeURIComponent(`${category} — ${video.title}`)}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D2CFE0] transition-colors duration-200 hover:text-[#F5BE62]"
            >
              <span>{t.common.enquireSimilar}</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}
