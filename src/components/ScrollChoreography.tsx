'use client'

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type UseScrollOptions,
} from 'framer-motion'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface ScrollSettleProps {
  children: ReactNode
  className?: string
  /** Scale the container settles from as it comes to rest in the viewport. */
  scaleFrom?: number
  /** Horizontal offset in pixels that settles to zero. */
  driftX?: number
  /** Vertical offset in pixels that settles to zero. */
  driftY?: number
  offset?: UseScrollOptions['offset']
}

/* Featured showcase container: settles from 0.97 to 1 with a counter-drift, transform only. */
export function ScrollSettle({
  children,
  className,
  scaleFrom = 0.97,
  driftX = 0,
  driftY = 0,
  offset = ['start end', 'center center'],
}: ScrollSettleProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const [ready, setReady] = useState(false)
  const { scrollYProgress } = useScroll({ target: ref, offset })
  const scale = useTransform(scrollYProgress, [0, 1], [scaleFrom, 1])
  const x = useTransform(scrollYProgress, [0, 1], [driftX, 0])
  const y = useTransform(scrollYProgress, [0, 1], [driftY, 0])

  useEffect(() => {
    setReady(true)
  }, [])

  const active = ready && !reduced

  return (
    <div ref={ref}>
      <motion.div
        style={active ? { scale, x, y } : undefined}
        className={cn('origin-center', active && 'will-change-transform', className)}
      >
        {children}
      </motion.div>
    </div>
  )
}

interface ScrollDriftProps {
  children: ReactNode
  className?: string
  /** Peak horizontal counter-drift in pixels on each side of the viewport crossing. */
  driftX?: number
  /** Peak vertical counter-drift in pixels on each side of the viewport crossing. */
  driftY?: number
  offset?: UseScrollOptions['offset']
}

/* Crossing drift: the content travels against the scroll direction, transform only. */
export function ScrollDrift({
  children,
  className,
  driftX = 0,
  driftY = 0,
  offset = ['start end', 'end start'],
}: ScrollDriftProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const [ready, setReady] = useState(false)
  const { scrollYProgress } = useScroll({ target: ref, offset })
  const x = useTransform(scrollYProgress, [0, 0.5, 1], [driftX, 0, -driftX])
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [driftY, 0, -driftY])

  useEffect(() => {
    setReady(true)
  }, [])

  const active = ready && !reduced

  return (
    <div ref={ref}>
      <motion.div
        style={active ? { x, y } : undefined}
        className={cn(active && 'will-change-transform', className)}
      >
        {children}
      </motion.div>
    </div>
  )
}
