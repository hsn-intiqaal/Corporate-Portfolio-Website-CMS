import { describe, expect, it } from 'vitest'
import { isServiceAreaCollection } from '@/lib/service-areas'

const validAreas = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: {},
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [51.4, 25.2],
            [51.6, 25.2],
            [51.6, 25.4],
            [51.4, 25.2],
          ],
        ],
      },
    },
  ],
}

describe('service-area boundaries', () => {
  it('accepts a valid polygon collection and an empty collection', () => {
    expect(isServiceAreaCollection(validAreas)).toBe(true)
    expect(isServiceAreaCollection({ type: 'FeatureCollection', features: [] })).toBe(true)
  })

  it('rejects malformed, open, and out-of-range polygons', () => {
    expect(isServiceAreaCollection({ type: 'FeatureCollection', features: [{ type: 'Feature' }] })).toBe(false)
    expect(
      isServiceAreaCollection({
        ...validAreas,
        features: [{ ...validAreas.features[0], geometry: { type: 'Polygon', coordinates: [] } }],
      }),
    ).toBe(false)
    expect(
      isServiceAreaCollection({
        ...validAreas,
        features: [
          {
            ...validAreas.features[0],
            geometry: {
              ...validAreas.features[0].geometry,
              coordinates: [
                [
                  [51.4, 25.2],
                  [51.6, 25.2],
                  [51.6, 25.4],
                  [51.5, 25.3],
                ],
              ],
            },
          },
        ],
      }),
    ).toBe(false)
    expect(
      isServiceAreaCollection({
        ...validAreas,
        features: [
          {
            ...validAreas.features[0],
            geometry: {
              ...validAreas.features[0].geometry,
              coordinates: [
                [
                  [181, 25.2],
                  [51.6, 25.2],
                  [51.6, 25.4],
                  [181, 25.2],
                ],
              ],
            },
          },
        ],
      }),
    ).toBe(false)
  })
})
