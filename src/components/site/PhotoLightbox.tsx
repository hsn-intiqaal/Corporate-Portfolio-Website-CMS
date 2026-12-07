'use client'

import React, { useRef, useState } from 'react'
import { MediaImage } from './MediaImage'

export type PhotoLightboxImage = {
  src: string | null
  thumbnailSrc: string | null
  alt: string
  width: number
  height: number
  thumbnailWidth: number
  thumbnailHeight: number
  focalX?: number | null
  focalY?: number | null
  unoptimized?: boolean
}

type Props = {
  images: PhotoLightboxImage[]
  labels: { gallery: string; previous: string; next: string; close: string }
  locale: string
}

export function PhotoLightbox({ images, labels, locale }: Props) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const openerRef = useRef<HTMLButtonElement>(null)
  const isRtl = locale === 'ar'

  const close = () => dialogRef.current?.close()
  const move = (offset: number) => {
    setActiveIndex((current) => (current === null ? null : (current + offset + images.length) % images.length))
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      close()
      return
    }
    if (images.length < 2) return
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      move(isRtl ? 1 : -1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      move(isRtl ? -1 : 1)
    }
  }

  const activeImage = activeIndex === null ? null : images[activeIndex]

  return (
    <>
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {images.map((image, index) => (
          <li key={`${image.src ?? 'image'}-${index}`}>
            <button
              type="button"
              aria-label={`${labels.gallery} ${index + 1}`}
              className="group block w-full cursor-zoom-in overflow-hidden rounded-xl"
              onClick={(event) => {
                openerRef.current = event.currentTarget
                setActiveIndex(index)
                dialogRef.current?.showModal()
              }}
            >
              <MediaImage
                src={image.thumbnailSrc}
                alt={image.alt}
                width={image.thumbnailWidth}
                height={image.thumbnailHeight}
                size="card"
                sizes="(max-width: 768px) 50vw, 25vw"
                unoptimized={image.unoptimized}
                style={image.focalX != null && image.focalY != null ? { objectPosition: `${image.focalX}% ${image.focalY}%` } : undefined}
                className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="photo-lightbox fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden border-0 bg-black/95 p-0 text-white backdrop:bg-black/85"
        aria-label={labels.gallery}
        onKeyDown={handleKeyDown}
        onClick={(event) => {
          if (event.target === dialogRef.current) close()
        }}
        onClose={() => {
          setActiveIndex(null)
          openerRef.current?.focus()
        }}
      >
        {activeImage && (
          <div className="relative flex h-full w-full items-center justify-center p-4 pb-16 sm:p-8">
            <button
              type="button"
              aria-label={labels.close}
              onClick={close}
              className="absolute end-4 top-4 z-10 flex size-11 items-center justify-center rounded-full bg-white/10 text-2xl text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white"
            >
              <span aria-hidden="true">&times;</span>
            </button>

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label={labels.previous}
                  onClick={() => move(-1)}
                  className="absolute start-3 top-1/2 z-10 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white sm:start-6"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className={`size-6 ${isRtl ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  >
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <button
                  type="button"
                  aria-label={labels.next}
                  onClick={() => move(1)}
                  className="absolute end-3 top-1/2 z-10 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white sm:end-6"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className={`size-6 ${isRtl ? '' : 'rotate-180'}`}
                    aria-hidden="true"
                  >
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
              </>
            )}

            <div key={activeIndex} className="photo-lightbox-image relative h-[75dvh] w-full max-w-7xl">
              <MediaImage
                src={activeImage.src}
                alt={activeImage.alt}
                width={activeImage.width}
                height={activeImage.height}
                size="large"
                fill
                priority
                sizes="100vw"
                unoptimized={activeImage.unoptimized}
                style={
                  activeImage.focalX != null && activeImage.focalY != null
                    ? { objectPosition: `${activeImage.focalX}% ${activeImage.focalY}%` }
                    : undefined
                }
                className="object-contain"
              />
            </div>

            {activeIndex !== null && images.length > 1 && (
              <p aria-live="polite" aria-atomic="true" className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm text-white/85">
                {activeIndex + 1} / {images.length}
              </p>
            )}
          </div>
        )}
      </dialog>
    </>
  )
}
