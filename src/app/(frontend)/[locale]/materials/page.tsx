import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'
import { Media } from '@/components/site/Media'
import { PageHeader } from '@/components/site/PageHeader'
import { isLocale } from '@/i18n/config'
import { getMaterials, getSettings } from '@/lib/data'
import { getTexts } from '@/lib/texts'
import { buildMetadata } from '@/lib/seo'

type Props = { params: Promise<{ locale: string }> }

export const revalidate = 3600

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const [settings, t] = await Promise.all([getSettings(locale), getTexts(locale)])
  return buildMetadata({
    locale,
    path: '/materials',
    fallbackTitle: t.materials,
    fallbackDescription: t.materialsIntro,
    settings,
  })
}

export default async function MaterialsPage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const [materials, t] = await Promise.all([getMaterials(locale), getTexts(locale)])
  const groups = [
    { key: 'marble', title: t.marbleCollection },
    { key: 'stone', title: t.stoneCollection },
    { key: 'granite', title: t.graniteCollection },
  ] as const

  return (
    <>
      <PageHeader
        title={t.materials}
        intro={t.materialsIntro}
        crumbs={[
          { name: t.home, path: `/${locale}` },
          { name: t.materials, path: `/${locale}/materials` },
        ]}
      />
      {groups.map(({ key, title }) => {
        const items = materials.filter((material) => material.category === key)
        if (items.length === 0) return null
        return (
          <section key={key} aria-labelledby={`materials-${key}`} className="py-12 sm:py-16">
            <div className="container-site">
              <h2 id={`materials-${key}`} className="section-title mb-7">
                {title}
              </h2>
              <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {items.map((material) => (
                  <li key={material.id} className="card">
                    <div className="relative aspect-[4/3] bg-soft">
                      <Media
                        resource={material.image}
                        fill
                        imgClassName="object-cover"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="text-lg font-semibold">{material.title}</h3>
                      {material.description && <p className="mt-2 text-sm text-muted">{material.description}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )
      })}
    </>
  )
}
