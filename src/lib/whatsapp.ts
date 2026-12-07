import type { Locale } from '@/i18n/config'

const messages: Record<Locale, string> = {
  en: "Hello, I'd like to discuss a project with Liyan Building.",
  ar: 'السلام عليكم، أود الاستفسار عن خدمات ليان للمباني.',
}

export function getWhatsAppHref(phone: string, locale: Locale) {
  const number = phone.replace(/\D/g, '')
  return `https://wa.me/${number}?text=${encodeURIComponent(messages[locale])}`
}
