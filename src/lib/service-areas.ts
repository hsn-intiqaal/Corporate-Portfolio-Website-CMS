import type { FeatureCollection, Polygon } from 'geojson'

export type ServiceAreaCollection = FeatureCollection<Polygon>

export const EMPTY_SERVICE_AREAS: ServiceAreaCollection = {
  type: 'FeatureCollection',
  features: [],
}

export const SERVICE_AREAS_ERROR_EN = 'Use valid polygon boundaries with no more than 20 areas and 5,000 map points in total.'
export const SERVICE_AREAS_ERROR_AR = 'ارسم حدوداً صحيحة بحد أقصى 20 منطقة و5,000 نقطة على الخريطة إجمالاً.'

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value)

const isPosition = (value: unknown): value is number[] =>
  Array.isArray(value) &&
  (value.length === 2 || value.length === 3) &&
  value.every((coordinate) => typeof coordinate === 'number' && Number.isFinite(coordinate)) &&
  value[0] >= -180 &&
  value[0] <= 180 &&
  value[1] >= -90 &&
  value[1] <= 90

export function isServiceAreaCollection(value: unknown): value is ServiceAreaCollection {
  if (!isRecord(value) || value.type !== 'FeatureCollection' || !Array.isArray(value.features) || value.features.length > 20) {
    return false
  }

  let pointCount = 0
  for (const feature of value.features) {
    if (
      !isRecord(feature) ||
      feature.type !== 'Feature' ||
      !isRecord(feature.geometry) ||
      feature.geometry.type !== 'Polygon' ||
      !Array.isArray(feature.geometry.coordinates) ||
      feature.geometry.coordinates.length === 0 ||
      (feature.properties !== null && !isRecord(feature.properties))
    ) {
      return false
    }

    for (const ring of feature.geometry.coordinates) {
      if (!Array.isArray(ring) || ring.length < 4 || !ring.every(isPosition)) return false
      pointCount += ring.length
      const first = ring[0]
      const last = ring[ring.length - 1]
      if (first[0] !== last[0] || first[1] !== last[1]) return false
      if (pointCount > 5000) return false
    }
  }

  return true
}

export function getServiceAreaCollection(value: unknown): ServiceAreaCollection | null {
  if (value == null) return null
  if (isServiceAreaCollection(value)) return value
  console.error('Invalid service-area boundaries in Settings; the map was not rendered.')
  return null
}
