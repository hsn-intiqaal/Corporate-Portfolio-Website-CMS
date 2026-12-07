import React from 'react'
import { serverURL } from '@/lib/paths'
import type { Media as MediaDoc } from '@/payload-types'
import { MediaImage } from './MediaImage'

type Props = {
  resource?: MediaDoc | number | string | null
  size?: 'thumbnail' | 'card' | 'large' | 'og'
  className?: string
  imgClassName?: string
  fill?: boolean
  priority?: boolean
  sizes?: string
  alt?: string
}

/** Responsive image from the media library (WebP/AVIF, lazy-loaded, alt text from the CMS). */
export function Media({ resource, size, className, imgClassName, fill, priority, sizes, alt }: Props) {
  if (!resource) return null
  const media = typeof resource === 'object' ? resource : null
  const variant = size ? media?.sizes?.[size] : undefined
  // Same-origin uploads are passed as local paths so next/image reads them without an extra HTTP hop.
  const raw = variant?.url || media?.url || null
  const src = raw ? (raw.startsWith(serverURL) ? raw.slice(serverURL.length) : raw) : null
  const width = variant?.width || media?.width || 1200
  const height = variant?.height || media?.height || 800
  const isSvg = media?.mimeType === 'image/svg+xml'
  const style = media?.focalX != null && media.focalY != null ? { objectPosition: `${media.focalX}% ${media.focalY}%` } : undefined

  const img = (
    <MediaImage
      src={src}
      alt={alt ?? media?.alt ?? ''}
      width={width}
      height={height}
      size={size}
      fill={fill}
      sizes={sizes ?? (fill ? '100vw' : `(max-width: 768px) 100vw, ${width}px`)}
      priority={priority}
      unoptimized={isSvg}
      className={imgClassName}
      style={style}
    />
  )
  return className ? <div className={className}>{img}</div> : img
}
