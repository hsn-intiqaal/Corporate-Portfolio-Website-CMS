import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { AnimatedNumber } from '@/components/site/AnimatedNumber'

describe('animated numbers', () => {
  it('renders the final localized value before the client animation starts', () => {
    const markup = renderToStaticMarkup(createElement(AnimatedNumber, { value: 1200, locale: 'en', numerals: 'western' }))
    expect(markup).toContain('1,200')
  })
})
