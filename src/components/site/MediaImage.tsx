'use client'

import Image from 'next/image'
import { useState } from 'react'
import type { CSSProperties } from 'react'

type Props = {
  src: string | null
  alt: string
  width: number
  height: number
  size?: 'thumbnail' | 'card' | 'large' | 'og'
  className?: string
  fill?: boolean
  priority?: boolean
  sizes: string
  style?: CSSProperties
  unoptimized?: boolean
}

const aspectClass = {
  thumbnail: 'aspect-square',
  card: 'aspect-[16/10]',
  large: 'aspect-[16/9]',
  og: 'aspect-[1200/630]',
}

function MissingImage({ alt, size, className, fill, style }: Pick<Props, 'alt' | 'size' | 'className' | 'fill' | 'style'>) {
  return (
    <div
      className={`media-fallback ${fill ? 'absolute inset-0' : `w-full ${aspectClass[size ?? 'card']}`} ${className ?? ''}`}
      role={alt ? 'img' : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      style={style}
    >
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect x="6.5" y="8.5" width="35" height="31" rx="3.5" />
        <circle cx="18" cy="19" r="3.5" />
        <path d="m9 34 9-9 6 6 5-5 10 10" />
      </svg>
    </div>
  )
}

export function MediaImage({ src, alt, width, height, size, className, fill, priority, sizes, style, unoptimized }: Props) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  if (!src || failedSrc === src) return <MissingImage alt={alt} size={size} className={className} fill={fill} style={style} />

  return (
    <Image
      src={src}
      alt={alt}
      {...(fill ? { fill: true } : { width, height })}
      sizes={sizes}
      priority={priority}
      unoptimized={unoptimized}
      className={className}
      style={style}
      onError={() => setFailedSrc(src)}
    />
  )
}
