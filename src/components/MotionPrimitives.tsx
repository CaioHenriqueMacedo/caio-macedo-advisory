'use client'

import {
  MotionConfig,
  motion,
  useInView,
  useScroll,
  useSpring,
  type MotionValue,
} from 'framer-motion'
import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react'
import { copy } from '@/src/data/copy'
import { cn } from '@/lib/utils'
import { useLocale } from './LocaleProvider'

/* Curves from the motion spec — primary for reveals, secondary for entrances */
export const EASE_PRIMARY = [0.16, 1, 0.3, 1] as const
export const EASE_SECONDARY = [0.22, 1, 0.36, 1] as const

export const SPRING_LAYOUT = {
  type: 'spring',
  stiffness: 420,
  damping: 36,
  mass: 0.7,
} as const

export function MotionRoot({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}

export function useFinePointer() {
  const [fine, setFine] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(pointer: fine) and (hover: hover)')
    const update = () => setFine(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return fine
}

/* ------------------------------------------------------------------ */
/*  Masked typography — line-by-line clip-path unmasking               */
/* ------------------------------------------------------------------ */

interface CinemaMaskProps {
  lines: ReactNode[]
  as?: ElementType
  className?: string
  lineClassName?: string
  mode?: 'inView' | 'controlled'
  show?: boolean
  delay?: number
  stagger?: number
}

const MASK_HIDDEN = { clipPath: 'inset(0 0 100% 0)', y: 36 }
const MASK_VISIBLE = { clipPath: 'inset(0 0 0% 0)', y: 0 }

export function CinemaMask({
  lines,
  as = 'h2',
  className,
  lineClassName,
  mode = 'inView',
  show = true,
  delay = 0,
  stagger = 0.07,
}: CinemaMaskProps) {
  const Tag = as as ElementType
  const headingRef = useRef<HTMLElement>(null)
  // Observe the heading itself: each masked line clips its own box, which makes
  // an IntersectionObserver placed on the line report zero visible area.
  const inView = useInView(headingRef, { once: true, amount: 'some' })
  const active = mode === 'controlled' ? show : inView

  return (
    <Tag ref={headingRef} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="-mb-[0.08em] block overflow-hidden pb-[0.08em]">
          <motion.span
            className={cn('block will-change-transform', lineClassName)}
            initial={MASK_HIDDEN}
            animate={active ? MASK_VISIBLE : MASK_HIDDEN}
            transition={{
              duration: 0.95,
              ease: EASE_PRIMARY,
              delay: active ? delay + i * stagger : 0,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

/* ------------------------------------------------------------------ */
/*  Scroll depth — 2px hairline progress bar                           */
/* ------------------------------------------------------------------ */

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-crimson"
      style={{ scaleX }}
    />
  )
}

/* ------------------------------------------------------------------ */
/*  Studio cursor — 7px inversion dot, disabled on touch devices       */
/* ------------------------------------------------------------------ */

type CursorMode = 'idle' | 'link' | 'card' | 'text'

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
      label.style.transform = `translate3d(${x + 14}px, ${y + 14}px, 0)`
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
        className="pointer-events-none fixed left-0 top-0 z-[110] mix-blend-difference"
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
          'pointer-events-none fixed left-0 top-0 z-[110] mix-blend-difference transition-opacity duration-200 ease-out',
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

/* ------------------------------------------------------------------ */
/*  Floating preview — spring-damped card that follows the pointer     */
/* ------------------------------------------------------------------ */

interface FloatingPreviewProps {
  visible: boolean
  x: MotionValue<number>
  y: MotionValue<number>
  children: ReactNode
}

export function FloatingPreview({ visible, x, y, children }: FloatingPreviewProps) {
  const springX = useSpring(x, { stiffness: 180, damping: 24, mass: 0.55 })
  const springY = useSpring(y, { stiffness: 180, damping: 24, mass: 0.55 })

  return (
    <div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[65] hidden md:block">
      <motion.div style={{ x: springX, y: springY }}>
        <motion.div
          initial={false}
          animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.96 }}
          transition={{ duration: visible ? 0.32 : 0.2, ease: EASE_PRIMARY }}
          className="origin-top-left"
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  )
}
