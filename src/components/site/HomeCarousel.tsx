'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { MediaImage } from './MediaImage'
import { Icon } from './Icon'

export type HomeCarouselSlide = {
  id: string
  href: string
  kindLabel: string
  actionLabel: string
  title: string
  excerpt: string
  image: {
    src: string | null
    alt: string
    width: number
    height: number
    objectPosition?: string
  }
}

type Props = {
  slides: HomeCarouselSlide[]
  brandName: string
  brandTagline: string
  label: string
  previousLabel: string
  nextLabel: string
  contactHref: string
  contactLabel: string
  contactIsExternal: boolean
}

export function HomeCarousel({
  slides,
  brandName,
  brandTagline,
  label,
  previousLabel,
  nextLabel,
  contactHref,
  contactLabel,
  contactIsExternal,
}: Props) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (slides.length < 2 || paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => setActiveIndex((index) => (index + 1) % slides.length), 7500)
    return () => window.clearInterval(timer)
  }, [activeIndex, paused, slides.length])

  if (slides.length === 0) return null

  const visibleIndex = activeIndex % slides.length
  const slide = slides[visibleIndex]
  const move = (offset: number) => setActiveIndex((index) => (index + offset + slides.length) % slides.length)

  return (
    <section
      className="home-showcase on-dark relative isolate h-[clamp(38rem,78svh,52rem)] overflow-hidden bg-dark text-white"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onPointerDown={() => setPaused(true)}
      onPointerUp={(event) => {
        if (!event.currentTarget.contains(document.activeElement)) setPaused(false)
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
    >
      <div key={slide.id} className="home-showcase__frame absolute inset-0 z-0">
        <Link
          href={slide.href}
          prefetch={false}
          tabIndex={0}
          aria-label={`${slide.actionLabel}: ${slide.title}`}
          className="absolute inset-0"
        >
          <MediaImage
            src={slide.image.src}
            alt={slide.image.alt || slide.title}
            width={slide.image.width}
            height={slide.image.height}
            fill
            priority={visibleIndex === 0}
            sizes="100vw"
            className="home-showcase__image object-cover"
            style={slide.image.objectPosition ? { objectPosition: slide.image.objectPosition } : undefined}
          />
        </Link>
      </div>
      <div className="home-showcase__veil pointer-events-none absolute inset-0 z-10" aria-hidden="true" />

      {slides.length > 1 ? (
        <>
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label={previousLabel}
            className="absolute start-2 top-1/2 z-30 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/45 bg-dark/30 text-white backdrop-blur-sm transition hover:border-accent hover:bg-accent/30 focus-visible:outline-white sm:start-6 sm:size-12"
          >
            <Icon name="arrow" className="size-5 rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label={nextLabel}
            className="absolute end-2 top-1/2 z-30 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/45 bg-dark/30 text-white backdrop-blur-sm transition hover:border-accent hover:bg-accent/30 focus-visible:outline-white sm:end-6 sm:size-12"
          >
            <Icon name="arrow" className="size-5" />
          </button>
        </>
      ) : null}

      <div className="container-site relative z-20 flex h-full flex-col justify-end pb-24 pt-24 sm:pb-24">
        <div key={slide.id} className="home-showcase__copy mx-10 max-w-3xl sm:mx-0">
          <div className="mb-5 border-s-2 border-accent ps-3">
            <p className="home-showcase__brand-name text-3xl font-extrabold text-white sm:text-[2.5rem]">{brandName}</p>
            {brandTagline ? <p className="mt-1 text-base text-white/75 sm:text-lg">{brandTagline}</p> : null}
          </div>
          <p className="eyebrow mb-4 flex items-center gap-3 text-accent">
            <span className="h-px w-10 bg-accent" aria-hidden="true" />
            {slide.kindLabel}
          </p>
          <h1 className="home-showcase__title max-w-3xl text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">{slide.title}</h1>
          {slide.excerpt ? (
            <p className="home-showcase__excerpt mt-5 line-clamp-3 max-w-2xl text-base text-white/85 sm:text-lg">{slide.excerpt}</p>
          ) : null}
          <div className="home-showcase__actions mx-0 mt-8 flex flex-wrap items-center justify-start gap-2 sm:flex-nowrap sm:gap-4">
            <Link href={slide.href} className="btn btn-secondary text-white">
              {slide.actionLabel}
              <Icon name="arrow" className="size-4" />
            </Link>
            {contactIsExternal ? (
              <a href={contactHref} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                <Icon name="whatsapp" className="size-5" />
                {contactLabel}
              </a>
            ) : (
              <Link href={contactHref} className="btn btn-light">
                {contactLabel}
              </Link>
            )}
          </div>
        </div>
      </div>
      {slides.length > 1 ? (
        <div className="absolute inset-x-0 bottom-2 z-30 flex justify-center">
          <div className="flex items-center gap-1.5" role="group" aria-label={label}>
            {slides.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={item.title}
                aria-pressed={index === visibleIndex}
                className="flex size-11 items-center justify-center rounded-full focus-visible:outline-white"
              >
                <span
                  className={`h-1 rounded-full transition-all duration-500 ${
                    index === activeIndex ? 'w-8 bg-accent' : 'w-3 bg-white/45 hover:bg-white/75'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  )
}
