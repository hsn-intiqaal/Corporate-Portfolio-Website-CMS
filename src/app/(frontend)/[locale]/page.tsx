import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'
import { TranslationNotice } from '@/components/site/Notices'
import { RenderSections } from '@/components/sections/RenderSections'
import { isLocale } from '@/i18n/config'
import { getTexts } from '@/lib/texts'
import { getArticles, getPage, getProjects, getSettings } from '@/lib/data'
import { buildMetadata } from '@/lib/seo'
import { ServiceAreaSection } from '@/components/site/ServiceAreas'
import { getServiceAreaCollection } from '@/lib/service-areas'
import { HomeCarousel, type HomeCarouselSlide } from '@/components/site/HomeCarousel'
import { docPath, serverURL } from '@/lib/paths'
import { getWhatsAppHref } from '@/lib/whatsapp'
import type { Article, Media, Project } from '@/payload-types'

type Props = { params: Promise<{ locale: string }> }

export const revalidate = 3600

const carouselImage = (resource: number | Media, fallbackAlt: string): HomeCarouselSlide['image'] => {
  const media = typeof resource === 'object' && resource !== null ? resource : null
  const variant = media?.sizes?.large
  const url = variant?.url || media?.url || null
  return {
    src: url ? (url.startsWith(serverURL) ? url.slice(serverURL.length) : url) : null,
    alt: media?.alt || fallbackAlt,
    width: variant?.width || media?.width || 1600,
    height: variant?.height || media?.height || 1000,
    objectPosition: media?.focalX != null && media.focalY != null ? `${media.focalX}% ${media.focalY}%` : undefined,
  }
}

const projectSlide = (project: Project, locale: 'ar' | 'en', kindLabel: string, actionLabel: string): HomeCarouselSlide => ({
  id: `project-${project.id}`,
  href: docPath('projects', project.slug, locale),
  kindLabel,
  actionLabel,
  title: project.title,
  excerpt: project.excerpt ?? '',
  image: carouselImage(project.coverImage, project.title),
})

const articleSlide = (article: Article, locale: 'ar' | 'en', kindLabel: string, actionLabel: string): HomeCarouselSlide => ({
  id: `article-${article.id}`,
  href: docPath('articles', article.slug, locale),
  kindLabel,
  actionLabel,
  title: article.title,
  excerpt: article.excerpt ?? '',
  image: carouselImage(article.coverImage, article.title),
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const [res, settings] = await Promise.all([getPage('home', locale), getSettings(locale)])
  return buildMetadata({ locale, path: '', meta: res?.doc.meta, fallbackTitle: settings.siteName, settings })
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const [res, settings, projects, articles] = await Promise.all([
    getPage('home', locale),
    getSettings(locale),
    getProjects(locale, { featured: true, limit: 3 }),
    getArticles(locale, { featured: true, limit: 3 }),
  ])
  if (!res) notFound()
  const t = await getTexts(locale)
  const projectSlides = projects.map((project) => projectSlide(project, locale, t.projects, t.viewProject))
  const articleSlides = articles.docs.map((article) => articleSlide(article, locale, t.articles, t.readArticle))
  const slides: HomeCarouselSlide[] = []
  for (let index = 0; index < Math.max(projectSlides.length, articleSlides.length); index += 1) {
    if (projectSlides[index]) slides.push(projectSlides[index])
    if (articleSlides[index]) slides.push(articleSlides[index])
  }
  slides.splice(5)
  const originalSections = res.doc.layout ?? []
  const firstVisibleIndex = originalSections.findIndex((section) => !section.settings?.hidden)
  const replaceHero = slides.length > 0 && firstVisibleIndex >= 0 && originalSections[firstVisibleIndex]?.blockType === 'hero'
  const sections = replaceHero ? originalSections.filter((_, index) => index !== firstVisibleIndex) : res.doc.layout
  const serviceAreas = getServiceAreaCollection(settings.serviceAreas)
  const hasContactMap = res.doc.layout?.some((section) => section.blockType === 'contact' && section.showMap)
  return (
    <>
      <TranslationNotice show={res.fallbackUsed} t={t} />
      {slides.length > 0 ? (
        <HomeCarousel
          slides={slides}
          brandName={settings.siteName}
          brandTagline={settings.tagline ?? ''}
          label={`${t.projects} · ${t.articles}`}
          previousLabel={t.previous}
          nextLabel={t.next}
          contactHref={settings.whatsapp ? getWhatsAppHref(settings.whatsapp, locale) : docPath('pages', 'request-a-quote', locale)}
          contactLabel={settings.whatsapp ? t.contactUs : t.requestQuote}
          contactIsExternal={Boolean(settings.whatsapp)}
        />
      ) : null}
      <RenderSections
        sections={sections}
        locale={locale}
        numerals={settings.arabicNumerals ?? 'western'}
        homeWhatsApp={settings.whatsapp}
        firstIsPageHeading={slides.length === 0}
      />
      {!hasContactMap && serviceAreas?.features.length ? (
        <ServiceAreaSection
          value={serviceAreas}
          title={t.serviceAreasTitle}
          intro={t.serviceAreasIntro}
          loadingText={t.mapLoading}
          errorText={t.mapLoadError}
        />
      ) : null}
    </>
  )
}
