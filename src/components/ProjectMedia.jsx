import { Image } from 'lucide-react'
import { useState } from 'react'

function isSafeMediaSource(src) {
  if (!src) return false
  if (src.startsWith('/') && !src.startsWith('//')) return true

  try {
    return new URL(src).protocol === 'https:'
  } catch {
    return false
  }
}

function ProjectMedia({ src, alt, className = '', placeholder = 'Project image not added yet' }) {
  const [unavailable, setUnavailable] = useState(!isSafeMediaSource(src))

  if (unavailable) {
    return (
      <div className={`project-media-placeholder ${className}`.trim()} role="img" aria-label={placeholder}>
        <Image size={24} aria-hidden="true" />
        <span>{placeholder}</span>
      </div>
    )
  }

  return (
    <img
      className={className}
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setUnavailable(true)}
    />
  )
}

export default ProjectMedia
