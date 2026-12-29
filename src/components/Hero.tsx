'use client'

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, ArrowDownToLine } from 'lucide-react'
import { useRef } from 'react'
import { copy } from '@/src/data/copy'
import { cn } from '@/lib/utils'
import { Clock } from './Clock'
import { useLocale } from './LocaleProvider'
import { CinemaMask, EASE_PRIMARY } from './MotionPrimitives'

interface HeroProps {
  started: boolean
  onDownloadSummary: () => void
}

export function Hero({ started, onDownloadSummary }: HeroProps) {
  const { locale } = useLocale()
  const c = copy[locale].hero
  const sectionRef = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const nameYRaw = useTransform(scrollYProgress, [0, 1], [0, 96])
  const asideYRaw = useTransform(scrollYProgress, [0, 1], [0, 44])
  const nameY = useSpring(nameYRaw, { stiffness: 120, damping: 30, restDelta: 0.001 })
  const asideY = useSpring(asideYRaw, { stiffness: 120, damping: 30, restDelta: 0.001 })

  return (
    <section
      ref={sectionRef}
      id="inicio"
      data-band="dark"
      className="band-dark relative overflow-hidden"
    >
      <div className="grain" aria-hidden />

      <div className="relative z-10 px-5 pt-24 md:px-10 md:pt-32 lg:px-14">
        <div className="label-mono flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-band pb-4 text-band-muted">
          <span>
            ({c.section}) — {c.metaLeft}
          </span>
          <span className="flex items-center gap-3 md:gap-5">
            <span className="hidden sm:inline">{c.metaRight}</span>
            <span aria-hidden className="hidden h-3 w-px bg-hair-dark sm:inline-block" />
            <span className="flex items-center gap-2">
              <span className="hidden md:inline">{c.clockLabel}</span>
              <Clock className="text-band" />
            </span>
          </span>
        </div>

        <div className="grid grid-cols-12 gap-x-6 pt-10 md:pt-14">
          <div className="col-span-12 lg:col-span-9">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: started ? 1 : 0 }}
              transition={{ duration: 0.6, ease: EASE_PRIMARY, delay: started ? 0.1 : 0 }}
              className="label-mono flex items-center gap-3 text-band-muted"
            >
              <span aria-hidden className="size-2 bg-crimson" />
              {c.eyebrow}
            </motion.p>

            <motion.div style={{ y: reduced ? 0 : nameY }}>
              <CinemaMask
                mode="controlled"
                show={started}
                delay={0.15}
                stagger={0.07}
                as="h1"
                className="display-hero mt-6 text-band md:mt-8"
                lines={[
                  c.lines[0],
                  <>
                    {c.lines[1]}
                    <span
                      aria-hidden
                      className="ml-[0.06em] inline-block size-[0.12em] bg-crimson align-baseline"
                    />
                  </>,
                ]}
              />
            </motion.div>

            <div className="mt-8 flex flex-col gap-3 border-t border-band pt-5 md:mt-10 md:flex-row md:items-center md:justify-between">
              <p className="label-mono text-band">{c.name}</p>
              <p className="label-mono flex items-center gap-2 text-band-muted">
                <span aria-hidden className="size-2 bg-rust" />
                {c.availability}
              </p>
            </div>
          </div>

          <motion.aside
            style={{ y: reduced ? 0 : asideY }}
            className="col-span-12 mt-10 lg:col-span-3 lg:mt-0 lg:border-l lg:border-band lg:pl-6"
          >
            <dl className="border-t border-band lg:border-t-0">
              {c.aside.map((row) => (
                <div
                  key={row.k}
                  className="grid grid-cols-12 gap-x-3 border-b border-band py-4 lg:grid-cols-1 lg:gap-y-1.5"
                >
                  <dt className="label-mono col-span-4 text-band-muted lg:col-span-1">{row.k}</dt>
                  <dd className="col-span-8 text-sm leading-snug text-band lg:col-span-1">{row.v}</dd>
                </div>
              ))}
            </dl>
            <p className="label-mono mt-5 hidden items-center gap-2 text-band-muted lg:flex">
              <span aria-hidden className="inline-block h-px w-6 bg-hair-dark" />
              {c.scroll}
            </p>
          </motion.aside>
        </div>

        <div className="mt-14 grid grid-cols-12 items-end gap-x-6 gap-y-8 md:mt-20">
          <div className="col-span-12 lg:col-span-7">
            <p className="max-w-[26ch] font-display text-[1.7rem] leading-[1.2] tracking-[-0.025em] text-band md:max-w-[34ch] md:text-[2.15rem]">
              {c.statement}
            </p>
            <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-band-muted md:text-lg">
              {c.lead}
            </p>
          </div>
          <div className="col-span-12 flex flex-col items-start gap-3 lg:col-span-5 lg:items-end lg:pb-1">
            <a href="#trabalho" className="btn btn-solid group w-full sm:w-auto">
              {c.ctaPrimary}
              <ArrowDown
                aria-hidden
                className="size-4 transition-transform duration-300 group-hover:translate-y-0.5"
                strokeWidth={1.5}
              />
            </a>
            <button type="button" onClick={onDownloadSummary} className="btn btn-hairline w-full sm:w-auto">
              {c.ctaSecondary}
              <ArrowDownToLine aria-hidden className="size-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-16 border-t border-band md:mt-24">
        <dl className="grid grid-cols-12 px-5 md:px-10 lg:px-14">
          {c.facts.map((fact, index) => (
            <div
              key={fact.k}
              className={cn(
                'col-span-12 border-b border-band py-6 md:col-span-4 md:border-b-0 md:border-l md:pl-6',
                index === 0 && 'md:border-l-0 md:pl-0',
                index === c.facts.length - 1 && 'border-b-0',
              )}
            >
              <dt className="label-mono text-band-muted">{fact.k}</dt>
              <dd className="mt-2 max-w-[36ch] text-base leading-snug text-band">{fact.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
