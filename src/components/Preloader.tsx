'use client'

import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { copy } from '@/src/data/copy'
import { EASE_PRIMARY } from './MotionPrimitives'
import { useLocale } from './LocaleProvider'

interface PreloaderProps {
  onDone: () => void
}

const DURATION = 1350

export function Preloader({ onDone }: PreloaderProps) {
  const { locale } = useLocale()
  const c = copy[locale].preloader
  const [count, setCount] = useState(0)
  const doneRef = useRef(false)
  const onDoneRef = useRef(onDone)
  onDoneRef.current = onDone

  useEffect(() => {
    let raf = 0
    let start: number | null = null

    const finish = () => {
      if (doneRef.current) return
      doneRef.current = true
      window.cancelAnimationFrame(raf)
      setCount(100)
      window.setTimeout(() => onDoneRef.current(), 160)
    }

    const step = (now: number) => {
      if (doneRef.current) return
      if (start === null) start = now
      const progress = Math.min((now - start) / DURATION, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * 100))
      if (progress < 1) raf = window.requestAnimationFrame(step)
      else finish()
    }

    raf = window.requestAnimationFrame(step)

    const skipEvents: (keyof WindowEventMap)[] = ['pointerdown', 'wheel', 'keydown', 'touchstart']
    skipEvents.forEach((event) => window.addEventListener(event, finish, { passive: true }))

    return () => {
      window.cancelAnimationFrame(raf)
      skipEvents.forEach((event) => window.removeEventListener(event, finish))
    }
  }, [])

  return (
    <motion.div
      aria-hidden
      className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-obsidian px-5 py-6 text-ink-dark md:px-10 md:py-8 lg:px-14"
      initial={{ clipPath: 'inset(0 0 0% 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.9, ease: EASE_PRIMARY }}
    >
      <div className="grain" aria-hidden />

      <div className="relative z-10 flex items-center justify-between label-mono text-muted-dark">
        <span className="font-display text-sm font-semibold uppercase tracking-[-0.03em] text-ink-dark">
          {c.wordmark}
        </span>
        <span>{c.label}</span>
      </div>

      <div className="relative z-10 flex items-end justify-between gap-6">
        <div>
          <p className="label-mono text-muted-dark">{c.loading}</p>
          <p className="display-hero mt-5 tabular-nums leading-[0.82] text-ink-dark">
            {String(count).padStart(3, '0')}
          </p>
        </div>
        <div className="hidden pb-2 text-right md:block">
          <p className="label-mono text-muted-dark">{c.place}</p>
          <span aria-hidden className="mt-4 ml-auto block size-2 bg-crimson" />
        </div>
      </div>

      <span
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-crimson"
        style={{ transform: `scaleX(${count / 100})` }}
      />
    </motion.div>
  )
}
