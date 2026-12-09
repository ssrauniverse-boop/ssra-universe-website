import { ExternalLink, Play } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { ResilientImage } from './ResilientImage'

export function VideoCard({ video }) {
  const { lang, t } = useLanguage()
  const category = lang === 'ta' ? video.categoryTa : video.categoryEn
  const youtubeThumb = `https://img.youtube.com/vi/${video.id}/hqdefault.jpg`

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#33255B] bg-[#1B1035] transition-colors duration-200 hover:border-[#E8A33D]/70">
      <a
        href={video.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${video.title} — ${t.common.watchOnYoutube}`}
        className="flex h-full flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A33D]"
      >
        <div className="relative aspect-video w-full overflow-hidden bg-[#0C081A]">
          <ResilientImage
            src={youtubeThumb}
            fallbackSrc={video.fallbackImage}
            alt={video.title}
            fallbackLabel={category}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C081A]/85 via-[#0C081A]/20 to-transparent" />
          <div className="absolute right-3 bottom-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#E63946] text-white shadow-md transition-transform duration-200 group-hover:scale-105">
            <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between gap-4 p-5">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-medium tracking-wide text-[#E8A33D]">{category}</p>
            <h3 className="font-heading text-lg leading-snug font-semibold text-[#F8F7FB] transition-colors duration-200 group-hover:text-[#F5BE62]">
              {video.title}
            </h3>
          </div>

          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E8A33D] transition-colors duration-200 group-hover:text-[#F5BE62]">
            <span>{t.common.watchOnYoutube}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </a>
    </article>
  )
}
