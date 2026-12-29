'use client'

import Image from 'next/image'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import { copy } from '@/src/data/copy'
import { Clock } from './Clock'
import { useLocale } from './LocaleProvider'
import { CinemaMask, EASE_PRIMARY } from './MotionPrimitives'

interface HeroProps {
  started: boolean
}

export function Hero({ started }: HeroProps) {
  const { locale } = useLocale()
  const c = copy[locale].hero
  const sectionRef = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const portraitYRaw = useTransform(scrollYProgress, [0, 1], [0, -56])
  const copyYRaw = useTransform(scrollYProgress, [0, 1], [0, 84])
  const portraitY = useSpring(portraitYRaw, { stiffness: 110, damping: 30, restDelta: 0.001 })
  const copyY = useSpring(copyYRaw, { stiffness: 110, damping: 30, restDelta: 0.001 })

  const lastLine = c.lines.length - 1

  return (
    <section
      ref={sectionRef}
      id="inicio"
      data-band="dark"
      className="band-dark relative isolate flex flex-col overflow-hidden lg:min-h-[100svh]"
    >
      <div className="grain" aria-hidden />

      <div className="relative z-10 flex flex-1 flex-col px-5 pt-24 md:px-10 md:pt-28 lg:px-14 lg:pt-32">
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

        <motion.div
          style={{ y: reduced ? 0 : copyY }}
          className="grid flex-1 grid-cols-12 gap-x-6 pt-10 md:pt-14 lg:pt-16"
        >
          <div className="col-span-12 lg:col-span-8 xl:col-span-7">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: started ? 1 : 0 }}
              transition={{ duration: 0.6, ease: EASE_PRIMARY, delay: started ? 0.1 : 0 }}
              className="label-mono flex items-start gap-3 text-band-muted"
            >
              <span aria-hidden className="mt-[0.42em] size-2 shrink-0 bg-crimson" />
              <span className="max-w-[46ch]">{c.eyebrow}</span>
            </motion.p>

            <CinemaMask
              mode="controlled"
              show={started}
              delay={0.18}
              stagger={0.09}
              as="h1"
              className="display-hero-statement mt-6 text-band md:mt-8"
              lines={c.lines.map((line, index) =>
                index === lastLine ? (
                  <span key={line} className="text-crimson">
                    {line}
                  </span>
                ) : (
                  line
                ),
              )}
            />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: started ? 1 : 0, y: started ? 0 : 16 }}
              transition={{ duration: 0.8, ease: EASE_PRIMARY, delay: started ? 0.65 : 0 }}
              className="mt-8 max-w-[52ch] text-base leading-relaxed text-band-muted md:mt-10 md:text-lg"
            >
              {c.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: started ? 1 : 0, y: started ? 0 : 16 }}
              transition={{ duration: 0.8, ease: EASE_PRIMARY, delay: started ? 0.78 : 0 }}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <a href="#contato" className="btn btn-solid btn-lg group">
                {c.ctaPrimary}
                <ArrowUpRight
                  aria-hidden
                  className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                />
              </a>
              <a href="#trabalho" className="btn btn-hairline btn-lg group">
                {c.ctaSecondary}
                <ArrowDown
                  aria-hidden
                  className="size-4 transition-transform duration-300 group-hover:translate-y-0.5"
                  strokeWidth={1.5}
                />
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.div
        style={{ y: reduced ? 0 : portraitY }}
        className="relative mt-12 aspect-[4/5] w-full overflow-hidden sm:aspect-[16/10] lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:aspect-auto lg:h-full lg:w-[47%]"
      >
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: started ? 1 : 0, scale: started ? 1 : 1.08 }}
          transition={{ duration: 1.8, ease: EASE_PRIMARY, delay: started ? 0.1 : 0 }}
        >
          <Image
            src="/images/hero-portrait.jpg"
            alt={c.portraitAlt}
            fill
            priority
            sizes="(min-width: 1024px) 47vw, 100vw"
            className="select-none object-cover object-center"
          />
        </motion.div>

        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-obsidian via-obsidian/60 to-transparent"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-28 bg-[linear-gradient(to_bottom,#0a0a0b_0%,rgba(10,10,11,0.85)_30%,rgba(10,10,11,0.45)_60%,transparent_100%)] lg:h-56"
        />
        <div
          aria-hidden
          className="absolute inset-y-0 left-0 hidden w-[38%] bg-gradient-to-r from-obsidian via-obsidian/70 to-transparent lg:block"
        />
        <div
          aria-hidden
          className="absolute inset-y-0 right-0 hidden w-16 bg-gradient-to-l from-obsidian/70 to-transparent lg:block"
        />

        <p className="label-mono absolute bottom-24 right-6 z-10 hidden items-center gap-2.5 text-band-muted lg:flex">
          <span aria-hidden className="size-1.5 bg-crimson" />
          {c.portraitCaption}
        </p>
      </motion.div>

      <div className="relative z-10 border-t border-band">
        <ul className="label-mono flex flex-wrap items-center gap-x-5 gap-y-2 px-5 py-4 text-band-muted md:px-10 lg:px-14">
          {c.status.map((item, index) => (
            <li key={item} className="flex items-center gap-5">
              {index > 0 ? (
                <span aria-hidden className="h-3 w-px bg-hair-dark" />
              ) : (
                <span aria-hidden className="size-1.5 bg-crimson" />
              )}
              <span className={index === c.status.length - 1 ? 'text-band' : undefined}>
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
