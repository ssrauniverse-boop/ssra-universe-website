import { Link } from 'react-router-dom'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { ResilientImage } from './ResilientImage'

/**
 * Shared image-led editorial card matching the Our Universe reference layout.
 * Renders consistent 16:10 imagery, numeric index, heading, description,
 * and optional internal route or external verified YouTube destination.
 */
export function EditorialImageCard({
  num,
  title,
  desc,
  imageSrc,
  fallbackSrc,
  imageAlt,
  meta,
  actionLabel,
  to,
  href,
}) {
  const isExternal = Boolean(href)
  const isInteractive = Boolean(to || href)

  const innerContent = (
    <>
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0C081A]">
        <ResilientImage
          src={imageSrc}
          fallbackSrc={fallbackSrc}
          alt={imageAlt}
          fallbackLabel={title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B1035]/80 via-transparent to-transparent" />
      </div>

      <div className="flex flex-1 flex-col justify-between gap-5 p-6">
        <div className="flex flex-col gap-2.5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#E8A33D]">
            {num && <span className="font-heading text-sm font-bold tabular-nums">{num}</span>}
            {num && meta && (
              <span aria-hidden="true" className="text-[#9B96B2]">
                ·
              </span>
            )}
            {meta && <span>{meta}</span>}
          </div>

          <h3 className="font-heading text-xl leading-snug font-bold text-[#F8F7FB] transition-colors duration-200 group-hover:text-[#F5BE62]">
            {title}
          </h3>

          <p className="text-sm leading-relaxed text-[#D2CFE0]">{desc}</p>
        </div>

        {actionLabel && (
          <div className="border-t border-white/10 pt-4">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#E8A33D] transition-colors duration-200 group-hover:text-[#F5BE62]">
              <span>{actionLabel}</span>
              {isExternal ? (
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              )}
            </span>
          </div>
        )}
      </div>
    </>
  )

  const cardClasses =
    'group flex h-full flex-col overflow-hidden rounded-xl border border-[#33255B] bg-[#1B1035] transition-colors duration-200 hover:border-[#E8A33D]/75'

  if (to) {
    return (
      <article className={cardClasses}>
        <Link
          to={to}
          aria-label={actionLabel ? `${title} — ${actionLabel}` : title}
          className="flex h-full flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A33D]"
        >
          {innerContent}
        </Link>
      </article>
    )
  }

  if (href) {
    return (
      <article className={cardClasses}>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={actionLabel ? `${title} — ${actionLabel}` : title}
          className="flex h-full flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A33D]"
        >
          {innerContent}
        </a>
      </article>
    )
  }

  return <article className={isInteractive ? cardClasses : 'group flex h-full flex-col overflow-hidden rounded-xl border border-[#33255B] bg-[#1B1035]'}>{innerContent}</article>
}
