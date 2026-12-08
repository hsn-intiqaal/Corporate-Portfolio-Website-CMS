'use client'

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { Locale } from '@/i18n/config'
import { intlLocale, type NumeralStyle } from '@/lib/format'

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

export function AnimatedNumber({ value, locale, numerals }: { value: number; locale: Locale; numerals: NumeralStyle }) {
  const ref = useRef<HTMLSpanElement>(null)
  const formatter = useMemo(() => new Intl.NumberFormat(intlLocale(locale, numerals)), [locale, numerals])
  const [count, setCount] = useState(value)

  useIsomorphicLayoutEffect(() => {
    const node = ref.current
    if (!node) return

    setCount(value)
    if (value === 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    let active = true
    let observer: IntersectionObserver | undefined

    const animate = () => {
      setCount(0)
      const startedAt = performance.now()
      const decimals = Math.min(3, (String(value).split('.')[1] ?? '').length)
      const precision = 10 ** decimals

      const update = (now: number) => {
        if (!active) return
        const progress = Math.min((now - startedAt) / 900, 1)
        const eased = 1 - (1 - progress) ** 3
        const next = progress === 1 ? value : Math.round(value * eased * precision) / precision
        setCount(next)
        if (progress < 1) frame = requestAnimationFrame(update)
      }

      frame = requestAnimationFrame(update)
    }

    const bounds = node.getBoundingClientRect()
    if (bounds.bottom >= 0 && bounds.top <= window.innerHeight) {
      animate()
    } else if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer?.disconnect()
            animate()
          }
        },
        { rootMargin: '80px 0px' },
      )
      observer.observe(node)
    }

    return () => {
      active = false
      observer?.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value, locale, numerals])

  return (
    <span ref={ref} className="animated-number tabular-nums">
      {formatter.format(count)}
    </span>
  )
}
