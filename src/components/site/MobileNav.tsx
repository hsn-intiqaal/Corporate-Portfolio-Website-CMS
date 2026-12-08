'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { Icon } from './Icon'

export type NavItem = { href: string; label: string; newTab?: boolean; children?: { href: string; label: string; newTab?: boolean }[] }

export function MobileNav({
  items,
  menuLabel,
  closeLabel,
  cta,
}: {
  items: NavItem[]
  menuLabel: string
  closeLabel: string
  cta?: { href: string; label: string } | null
}) {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  // Close the menu after navigating (state adjusted during render, as React recommends).
  const [lastPath, setLastPath] = useState(pathname)
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setOpen(false)
  }
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <div className="lg:hidden">
      <button
        type="button"
        className="rounded-md p-2 hover:bg-black/5"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(!open)}
      >
        <span className="sr-only">{open ? closeLabel : menuLabel}</span>
        <Icon name={open ? 'close' : 'menu'} className="size-6" />
      </button>
      {open && (
        <nav
          id="mobile-menu"
          className="mobile-menu on-dark fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-accent/30 px-4 py-6 text-white"
        >
          <ul className="space-y-1">
            {items.map((item) => (
              <li key={item.href + item.label}>
                <Link
                  href={item.href}
                  className="block rounded-lg px-3 py-3 text-lg font-medium text-white hover:bg-white/10"
                  target={item.newTab ? '_blank' : undefined}
                >
                  {item.label}
                </Link>
                {item.children && item.children.length > 0 && (
                  <ul className="ms-4 border-s border-white/15 ps-2">
                    {item.children.map((c) => (
                      <li key={c.href + c.label}>
                        <Link
                          href={c.href}
                          className="block rounded-lg px-3 py-2 text-white/70 hover:bg-white/10 hover:text-white"
                          target={c.newTab ? '_blank' : undefined}
                        >
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          {cta && (
            <Link href={cta.href} className="btn btn-light mt-6 w-full">
              {cta.label}
            </Link>
          )}
        </nav>
      )}
    </div>
  )
}
