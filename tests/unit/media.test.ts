import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { Media } from '@/components/site/Media'

describe('media fallback', () => {
  it('renders a branded placeholder for an unresolved media reference', () => {
    const markup = renderToStaticMarkup(createElement(Media, { resource: 42, alt: 'Project facade', size: 'card' }))
    expect(markup).toContain('media-fallback')
    expect(markup).toContain('aria-label="Project facade"')
  })
})
