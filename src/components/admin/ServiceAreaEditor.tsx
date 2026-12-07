'use client'

import { FieldLabel, useField, useTranslation } from '@payloadcms/ui'
import type { JSONFieldClientComponent } from 'payload'
import React, { useEffect, useRef, useState } from 'react'
import type * as Leaflet from 'leaflet'
import {
  EMPTY_SERVICE_AREAS,
  isServiceAreaCollection,
  SERVICE_AREAS_ERROR_AR,
  SERVICE_AREAS_ERROR_EN,
  type ServiceAreaCollection,
} from '@/lib/service-areas'

const isCreatedEvent = (event: Leaflet.LeafletEvent): event is Leaflet.DrawEvents.Created => 'layer' in event && 'layerType' in event

export const ServiceAreaEditor: JSONFieldClientComponent = ({ field, path, readOnly }) => {
  const { i18n } = useTranslation()
  const isArabic = i18n.language.startsWith('ar')
  const { disabled, errorMessage, setValue, showError, value } = useField<unknown>({ path })
  const mapElement = useRef<HTMLDivElement>(null)
  const layersRef = useRef<Leaflet.FeatureGroup | null>(null)
  const setValueRef = useRef(setValue)
  const valueRef = useRef(value)
  const [mapError, setMapError] = useState<string | null>(null)
  const [areaCount, setAreaCount] = useState(isServiceAreaCollection(value) ? value.features.length : 0)
  const unavailableText = isArabic ? 'تعذر تحميل الخريطة.' : 'The map could not be loaded.'
  const invalidText = isArabic ? SERVICE_AREAS_ERROR_AR : SERVICE_AREAS_ERROR_EN
  const isDisabled = disabled || Boolean(readOnly)

  useEffect(() => {
    setValueRef.current = setValue
    valueRef.current = value
  }, [setValue, value])

  useEffect(() => {
    const container = mapElement.current
    if (!container) return

    let disposed = false
    let map: Leaflet.Map | null = null

    const initialize = async () => {
      try {
        const leafletModule = await import('leaflet')
        await import('leaflet-draw')
        if (disposed) return

        const L = leafletModule.default
        map = L.map(container, { center: [25.2854, 51.531], zoom: 8, scrollWheelZoom: false })
        const tileLayer = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          maxZoom: 19,
        }).addTo(map)
        tileLayer.on('tileerror', () => setMapError(unavailableText))

        const layers = new L.FeatureGroup().addTo(map)
        layersRef.current = layers

        const initialAreas = isServiceAreaCollection(valueRef.current) ? valueRef.current : EMPTY_SERVICE_AREAS
        if (valueRef.current != null && !isServiceAreaCollection(valueRef.current)) setMapError(invalidText)
        L.geoJSON(initialAreas, {
          style: { color: '#8b734b', weight: 3, fillColor: '#b59a6a', fillOpacity: 0.22 },
        }).eachLayer((layer) => layers.addLayer(layer))

        if (!isDisabled) {
          const drawControl = new L.Control.Draw({
            position: 'topleft',
            draw: {
              polygon: {
                allowIntersection: false,
                showArea: true,
                shapeOptions: { color: '#8b734b', weight: 3, fillColor: '#b59a6a', fillOpacity: 0.22 },
              },
              polyline: false,
              rectangle: false,
              circle: false,
              circlemarker: false,
              marker: false,
            },
            edit: { featureGroup: layers, remove: true },
          })
          map.addControl(drawControl)

          const saveAreas = () => {
            const features = layers.getLayers().flatMap((layer) => {
              if (!(layer instanceof L.Polygon)) return []
              const geometry = layer.toGeoJSON().geometry
              if (geometry.type !== 'Polygon') return []
              return [{ type: 'Feature' as const, properties: {}, geometry }]
            })
            const next: ServiceAreaCollection = { type: 'FeatureCollection', features }
            if (!isServiceAreaCollection(next)) {
              setMapError(invalidText)
              return
            }

            setMapError(null)
            setAreaCount(next.features.length)
            setValueRef.current(next)
          }

          map.on(L.Draw.Event.CREATED, (event) => {
            if (isCreatedEvent(event) && event.layer instanceof L.Polygon) {
              layers.addLayer(event.layer)
              saveAreas()
            }
          })
          map.on(L.Draw.Event.EDITED, saveAreas)
          map.on(L.Draw.Event.DELETED, saveAreas)
        }

        const bounds = layers.getBounds()
        if (bounds.isValid()) map.fitBounds(bounds.pad(0.12), { maxZoom: 13 })
      } catch (error) {
        console.error('Could not initialize the service-area editor map.', error)
        setMapError(unavailableText)
      }
    }

    void initialize()
    return () => {
      disposed = true
      layersRef.current = null
      map?.remove()
    }
  }, [invalidText, isDisabled, unavailableText])

  const clearAreas = () => {
    layersRef.current?.clearLayers()
    const empty: ServiceAreaCollection = { type: 'FeatureCollection', features: [] }
    setAreaCount(0)
    setMapError(null)
    setValue(empty)
  }

  const instructions = isArabic
    ? 'ارسم حدود كل منطقة من أداة المضلع، ثم استخدم أدوات التعديل أو الحذف لضبطها.'
    : 'Draw each service area with the polygon tool. Use the edit and delete tools to adjust boundaries.'
  const clearLabel = isArabic ? 'مسح جميع المناطق' : 'Clear all areas'
  const countLabel = isArabic
    ? `${areaCount} ${areaCount === 1 ? 'منطقة عمل' : 'مناطق عمل'}`
    : `${areaCount} ${areaCount === 1 ? 'work area' : 'work areas'}`

  return (
    <div className="service-area-editor">
      <FieldLabel htmlFor={`${path}-map`} label={field.label} localized={field.localized} path={path} required={field.required} />
      <p className="service-area-editor__description">{instructions}</p>
      <div
        ref={mapElement}
        id={`${path}-map`}
        className="service-area-editor__map"
        role="region"
        aria-label={isArabic ? 'محرر خريطة مناطق العمل' : 'Service area boundary editor'}
      />
      <div className="service-area-editor__actions">
        <p aria-live="polite">{countLabel}</p>
        <button type="button" onClick={clearAreas} disabled={isDisabled || areaCount === 0}>
          {clearLabel}
        </button>
      </div>
      {mapError && (
        <p className="service-area-editor__error" role="alert">
          {mapError}
        </p>
      )}
      {showError && errorMessage && (
        <p className="service-area-editor__error" role="alert">
          {errorMessage}
        </p>
      )}
    </div>
  )
}
