import { useState } from 'react'

export function ResilientImage({
  src,
  fallbackSrc,
  alt,
  className = '',
  fallbackLabel = 'SSRA UNIVERSE',
  loading = 'lazy',
}) {
  const [stage, setStage] = useState(0)

  const handleError = () => {
    setStage((prev) => prev + 1)
  }

  if (stage === 0 && src) {
    return (
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={handleError}
        className={className}
      />
    )
  }

  if (stage === 1 && fallbackSrc) {
    return (
      <img
        src={fallbackSrc}
        alt={alt}
        loading={loading}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={handleError}
        className={className}
      />
    )
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`flex items-center justify-center bg-gradient-to-br from-[#1B1035] via-[#26184A] to-[#0C081A] px-4 text-center ${className}`}
    >
      <span className="font-heading text-sm font-semibold tracking-wide text-[#E8A33D]">
        {fallbackLabel}
      </span>
    </div>
  )
}
