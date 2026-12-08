import React from 'react'
import { getServiceAreaCollection } from '@/lib/service-areas'
import { Section, SectionHeading, type SectionSettings } from './Section'
import { ServiceAreaMap } from './ServiceAreaMap'

type Props = {
  value: unknown
  title: string
  intro: string
  loadingText: string
  errorText: string
  settings?: SectionSettings | null
}

export function ServiceAreaSection({ value, title, intro, loadingText, errorText, settings }: Props) {
  const areas = getServiceAreaCollection(value)
  if (!areas?.features.length) return null

  return (
    <Section settings={settings}>
      <div className="container-site">
        <SectionHeading title={title} intro={intro} />
        <ServiceAreaMap areas={areas} title={title} loadingText={loadingText} errorText={errorText} />
      </div>
    </Section>
  )
}

export function FooterServiceAreas({ value, title, intro, loadingText, errorText }: Props) {
  const areas = getServiceAreaCollection(value)
  if (!areas?.features.length) return null

  return (
    <div className="border-t border-white/10 py-8">
      <div className="container-site grid items-center gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div>
          <h2 className="text-xl font-semibold text-white">{title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-white/65">{intro}</p>
        </div>
        <ServiceAreaMap areas={areas} title={title} loadingText={loadingText} errorText={errorText} compact />
      </div>
    </div>
  )
}
