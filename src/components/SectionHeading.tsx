'use client'

import { CinemaMask } from './MotionPrimitives'
import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  index: string
  label: string
  lines: string[]
  lead?: string
  className?: string
}

export function SectionHeading({ index, label, lines, lead, className }: SectionHeadingProps) {
  return (
    <div className={cn('grid grid-cols-12 gap-x-6 gap-y-7', className)}>
      <div className="col-span-12">
        <div className="flex items-center gap-4 border-b border-band pb-4">
          <span className="label-mono text-band-muted">({index})</span>
          <span className="label-mono text-band">{label}</span>
          <span aria-hidden className="h-px flex-1" style={{ backgroundColor: 'var(--band-border)' }} />
          <span aria-hidden className="size-2 bg-crimson" />
        </div>
      </div>
      <div className="col-span-12 lg:col-span-7">
        <CinemaMask as="h2" lines={lines} className="display-section text-band" />
      </div>
      {lead ? (
        <p className="col-span-12 max-w-[46ch] text-base leading-relaxed text-band-muted lg:col-span-4 lg:col-start-9 lg:pt-2">
          {lead}
        </p>
      ) : null}
    </div>
  )
}
