import { describe, expect, it } from 'vitest'
import { getWhatsAppHref } from '@/lib/whatsapp'

describe('WhatsApp contact links', () => {
  it('normalizes the phone number and pre-fills the English message', () => {
    const url = new URL(getWhatsAppHref('+974 7444-8118', 'en'))
    expect(url.pathname).toBe('/97474448118')
    expect(url.searchParams.get('text')).toBe("Hello, I'd like to discuss a project with Liyan Building.")
  })

  it('pre-fills the Arabic message for Arabic pages', () => {
    const url = new URL(getWhatsAppHref('97474448118', 'ar'))
    expect(url.searchParams.get('text')).toBe('السلام عليكم، أود الاستفسار عن خدمات ليان للمباني.')
  })
})
