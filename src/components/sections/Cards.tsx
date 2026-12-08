import Link from 'next/link'
import React from 'react'
import type { Project, Service } from '@/payload-types'
import type { Locale } from '@/i18n/config'
import { getTexts } from '@/lib/texts'
import { formatMonthYear, type NumeralStyle } from '@/lib/format'
import { docPath } from '@/lib/paths'
import { Icon } from '../site/Icon'
import { Media } from '../site/Media'

export async function ServiceCard({
  service,
  locale,
  showExcerpt = true,
  as: Heading = 'h3',
}: {
  service: Service
  locale: Locale
  showExcerpt?: boolean
  as?: 'h2' | 'h3'
}) {
  const t = await getTexts(locale)
  const href = docPath('services', service.slug, locale)
  const hasImage = service.image && typeof service.image === 'object'
  return (
    <article className="card group flex h-full flex-col text-ink">
      {hasImage ? (
        <Media
          resource={service.image}
          size="card"
          imgClassName="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
          className="overflow-hidden"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      ) : null}
      <div className="flex flex-1 flex-col p-6">
        {!hasImage && service.icon && (
          <span className="mb-4 flex size-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
            <Icon name={service.icon} className="size-6" />
          </span>
        )}
        <Heading className="text-xl">
          <Link href={href} className="after:absolute after:inset-0 focus:outline-none">
            {service.title}
          </Link>
        </Heading>
        {showExcerpt && service.excerpt && <p className="mt-3 flex-1 text-muted">{service.excerpt}</p>}
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
          {t.viewService} <Icon name="arrow" className="size-4" />
        </span>
      </div>
    </article>
  )
}

export function ProjectCard({
  project,
  locale,
  numerals,
  as: Heading = 'h3',
}: {
  project: Project
  locale: Locale
  numerals: NumeralStyle
  as?: 'h2' | 'h3'
}) {
  const href = docPath('projects', project.slug, locale)
  const category = project.categories?.find((c) => typeof c === 'object')
  return (
    <article className="brand-surface group relative overflow-hidden rounded-2xl bg-dark text-white shadow-sm">
      <Media
        resource={project.coverImage}
        size="card"
        imgClassName="aspect-[4/3] w-full object-cover opacity-90 transition duration-500 group-hover:scale-105 group-hover:opacity-75"
        sizes="(max-width: 768px) 100vw, 33vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/20 to-transparent" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 p-5">
        {category && typeof category === 'object' && (
          <span className="mb-2 inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur">{category.title}</span>
        )}
        <Heading className="text-lg text-white">
          <Link href={href} className="after:absolute after:inset-0 focus:outline-none">
            {project.title}
          </Link>
        </Heading>
        <p className="mt-1 flex flex-wrap gap-x-3 text-sm text-white/75">
          {project.location && <span>{project.location}</span>}
          {project.completedAt && <span>{formatMonthYear(project.completedAt, locale, numerals)}</span>}
        </p>
      </div>
    </article>
  )
}
