'use client'

import { useEffect, useRef, useState } from 'react'
import { copy } from '@/src/data/copy'
import { cn } from '@/lib/utils'
import { useLocale } from './LocaleProvider'
import { useFinePointer } from './MotionPrimitives'

type CursorMode = 'idle' | 'link' | 'card' | 'text'

/* 7px inversion dot, driven directly by pointermove with no easing. */
export function StudioCursor() {
  const fine = useFinePointer()
  const { locale } = useLocale()
  const dotRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLDivElement>(null)
  const [mode, setMode] = useState<CursorMode>('idle')

  useEffect(() => {
    if (!fine) return
    const dot = dotRef.current
    const label = labelRef.current
    if (!dot || !label) return

    const root = document.documentElement
    root.classList.add('studio-cursor')

    const place = (x: number, y: number) => {
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`
      label.style.transform = `translate3d(${x + 18}px, ${y + 18}px, 0)`
    }

    const onMove = (event: PointerEvent) => {
      place(event.clientX, event.clientY)
    }
    const onOver = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null
      if (!target) return setMode('idle')
      if (target.closest('[data-cursor="view"]')) return setMode('card')
      if (target.closest('input, textarea')) return setMode('text')
      if (target.closest('a, button, [role="button"], summary')) return setMode('link')
      setMode('idle')
    }
    const onLeave = () => place(-200, -200)

    place(-200, -200)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerover', onOver, { passive: true })
    root.addEventListener('mouseleave', onLeave)

    return () => {
      root.classList.remove('studio-cursor')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerover', onOver)
      root.removeEventListener('mouseleave', onLeave)
    }
  }, [fine])

  if (!fine) return null

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[110] will-change-transform mix-blend-difference"
      >
        <span
          className={cn(
            'block size-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink-dark transition-[scale,opacity] duration-200 ease-out',
            mode === 'link' ? 'scale-200' : 'scale-100',
            mode === 'text' ? 'opacity-0' : 'opacity-100',
          )}
        />
      </div>
      <div
        ref={labelRef}
        aria-hidden
        className={cn(
          'pointer-events-none fixed left-0 top-0 z-[110] will-change-transform mix-blend-difference transition-opacity duration-200 ease-out',
          mode === 'card' ? 'opacity-100' : 'opacity-0',
        )}
      >
        <span className="label-mono block whitespace-nowrap text-ink-dark">
          {copy[locale].cursor.open}
        </span>
      </div>
    </>
  )
}
