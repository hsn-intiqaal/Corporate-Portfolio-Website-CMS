'use client'

import React, { useEffect, useRef, useState } from 'react'
import type * as Leaflet from 'leaflet'
import type { ServiceAreaCollection } from '@/lib/service-areas'

type Props = {
  areas: ServiceAreaCollection
  title: string
  loadingText: string
  errorText: string
  compact?: boolean
}

export function ServiceAreaMap({ areas, title, loadingText, errorText, compact = false }: Props) {
  const mapElement = useRef<HTMLDivElement>(null)
  const [shouldLoad, setShouldLoad] = useState(false)
  const [ready, setReady] = useState(false)
  const [mapError, setMapError] = useState(false)

  useEffect(() => {
    const container = mapElement.current
    if (!container) return
    if (!('IntersectionObserver' in window)) {
      const timer = globalThis.setTimeout(() => setShouldLoad(true), 0)
      return () => globalThis.clearTimeout(timer)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true)
          observer.disconnect()
        }
      },
      { rootMargin: '200px' },
    )
    observer.observe(container)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!shouldLoad) return
    const container = mapElement.current
    if (!container) return

    let disposed = false
    let map: Leaflet.Map | null = null

    const initialize = async () => {
      try {
        const leafletModule = await import('leaflet')
        if (disposed) return

        const L = leafletModule.default
        map = L.map(container, {
          center: [25.2854, 51.531],
          zoom: 8,
          zoomControl: !compact,
          scrollWheelZoom: false,
          dragging: !compact,
          touchZoom: !compact,
          doubleClickZoom: !compact,
          keyboard: !compact,
          boxZoom: !compact,
        })
        const tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          maxZoom: 19,
        }).addTo(map)
        tiles.on('tileerror', () => setMapError(true))

        const areaLayer = L.geoJSON(areas, {
          style: { color: '#8b734b', weight: 3, fillColor: '#b59a6a', fillOpacity: 0.25 },
        }).addTo(map)
        const bounds = areaLayer.getBounds()
        if (bounds.isValid()) map.fitBounds(bounds.pad(0.12), { maxZoom: 13 })
        setReady(true)
      } catch (error) {
        console.error('Could not initialize the service-area map.', error)
        setMapError(true)
      }
    }

    void initialize()
    return () => {
      disposed = true
      map?.remove()
    }
  }, [areas, compact, shouldLoad])

  return (
    <div className={`service-areas-map-shell ${compact ? 'service-areas-map-shell--compact' : ''}`}>
      <div ref={mapElement} className="service-areas-map" role="region" aria-label={title} />
      {!ready && !mapError && (
        <p className="service-areas-map__status" role="status">
          {loadingText}
        </p>
      )}
      {mapError && (
        <p className="service-areas-map__status service-areas-map__status--error" role="alert">
          {errorText}
        </p>
      )}
    </div>
  )
}
