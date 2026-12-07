import React from 'react'
import { Media } from './Media'
import type { Media as MediaDoc } from '@/payload-types'

type Props = {
  logo?: MediaDoc | number | null
  name?: string | null
  tagline?: string | null
  dark?: boolean
}

export function BrandLockup({ logo, name, tagline, dark = false }: Props) {
  return (
    <span className="flex min-w-0 items-center gap-2.5">
      {logo && typeof logo === 'object' && (
        <span className="flex h-10 w-12 shrink-0 items-center justify-center overflow-hidden rounded-md border border-[#8b734b]/60 bg-[#171615] p-1 shadow-sm sm:h-11 sm:w-[3.75rem]">
          <Media resource={logo} imgClassName="h-full w-full object-contain" sizes="60px" alt="" />
        </span>
      )}
      <span className={`flex min-w-0 flex-col leading-tight ${dark ? 'text-white' : 'text-brand-dark'}`}>
        <span className="truncate text-sm font-bold tracking-wide sm:text-base">{name}</span>
        {tagline && <span className="mt-1 hidden max-w-36 text-[0.62rem] font-medium tracking-wide opacity-70 sm:inline">{tagline}</span>}
      </span>
    </span>
  )
}
