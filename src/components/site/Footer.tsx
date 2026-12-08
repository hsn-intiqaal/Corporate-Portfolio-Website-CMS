import Link from 'next/link'
import React from 'react'
import { getTexts } from '@/lib/texts'
import type { Locale } from '@/i18n/config'
import { getFooter, getSettings } from '@/lib/data'
import { formatYear } from '@/lib/format'
import { CMSLink, type LinkData } from './CMSLink'
import { BrandLockup } from './BrandLockup'
import { Icon, SocialIcon } from './Icon'
import { NewsletterForm } from '../forms/NewsletterForm'
import { FooterServiceAreas } from './ServiceAreas'

const socialLabels: Record<string, string> = {
  facebook: 'Facebook',
  instagram: 'Instagram',
  linkedin: 'LinkedIn',
  snapchat: 'Snapchat',
  tiktok: 'TikTok',
  x: 'X',
  youtube: 'YouTube',
}

export async function Footer({ locale }: { locale: Locale }) {
  const [footer, settings] = await Promise.all([getFooter(locale), getSettings(locale)])
  const t = await getTexts(locale)
  const numerals = settings.arabicNumerals ?? 'western'
  const logo = settings.logoLight ?? settings.logo

  return (
    <footer className="on-dark brand-surface border-t border-accent/35 bg-brand text-white/80">
      <div className="container-site grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Link href={`/${locale}`} className="inline-block">
            <BrandLockup logo={logo} name={settings.siteName} tagline={settings.tagline} dark />
          </Link>
          {footer.about && <p className="mt-4 max-w-sm text-sm leading-relaxed">{footer.about}</p>}
          {settings.social && settings.social.length > 0 && (
            <div className="mt-6">
              <p className="sr-only">{t.followUs}</p>
              <ul className="flex flex-wrap gap-2">
                {settings.social.map((s) => {
                  const platform = s.platform.toLowerCase()
                  const label = socialLabels[platform] ?? s.platform
                  return (
                    <li key={s.id ?? s.url}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 text-sm font-medium text-white transition hover:bg-white/20"
                        aria-label={label}
                      >
                        <SocialIcon platform={platform} className="size-5" />
                        <span>{label}</span>
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          )}
        </div>

        {(footer.columns ?? []).map((col) => (
          <div key={col.id ?? col.title}>
            <h2 className="mb-4 text-base font-semibold text-white">{col.title}</h2>
            <ul className="space-y-2 text-sm">
              {(col.links ?? []).map((l) => (
                <li key={l.id}>
                  <CMSLink link={l.link as LinkData} locale={locale} className="hover:text-white" />
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h2 className="mb-4 text-base font-semibold text-white">{t.contactUs}</h2>
          <ul className="space-y-3 text-sm">
            {settings.phone && (
              <li className="flex items-start gap-2">
                <Icon name="phone" className="mt-0.5 size-4 shrink-0" />
                <a href={`tel:${settings.phone.replace(/\s/g, '')}`} dir="ltr" className="hover:text-white">
                  {settings.phone}
                </a>
              </li>
            )}
            {settings.email && (
              <li className="flex items-start gap-2">
                <Icon name="mail" className="mt-0.5 size-4 shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-white">
                  {settings.email}
                </a>
              </li>
            )}
            {settings.address && (
              <li className="flex items-start gap-2">
                <Icon name="pin" className="mt-0.5 size-4 shrink-0" />
                <span className="whitespace-pre-line">{settings.address}</span>
              </li>
            )}
          </ul>
        </div>
      </div>
      <FooterServiceAreas
        value={settings.serviceAreas}
        title={t.serviceAreasTitle}
        intro={t.serviceAreasIntro}
        loadingText={t.mapLoading}
        errorText={t.mapLoadError}
      />
      {settings.newsletterEnabled !== false && (
        <div className="border-t border-white/10">
          <div className="container-site grid items-center gap-6 py-10 lg:grid-cols-2">
            <div>
              <h2 className="text-lg font-semibold text-white">{t.newsletter.title}</h2>
              <p className="mt-1 text-sm">{t.newsletter.text}</p>
            </div>
            <NewsletterForm locale={locale} t={t.newsletter} dark />
          </div>
        </div>
      )}
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-3 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {formatYear(new Date().getFullYear(), locale, numerals)} {settings.siteName}. {t.rights}
          </p>
          <ul className="flex flex-wrap items-center gap-4">
            <li>
              <a href={`/${locale}/feed.xml`} className="inline-flex items-center gap-1 hover:text-white">
                <Icon name="rss" className="size-3.5" /> {t.rss}
              </a>
            </li>
            {(footer.legalLinks ?? []).map((l) => (
              <li key={l.id}>
                <CMSLink link={l.link as LinkData} locale={locale} className="hover:text-white" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
