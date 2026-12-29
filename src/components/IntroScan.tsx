'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { copy } from '@/src/data/copy'
import { cn } from '@/lib/utils'
import { useLocale } from './LocaleProvider'
import { EASE_PRIMARY, SPRING_LAYOUT } from './MotionPrimitives'
import { SectionHeading } from './SectionHeading'

type Mode = 'editorial' | 'scan'

export function IntroScan() {
  const { locale } = useLocale()
  const c = copy[locale].intro
  const [mode, setMode] = useState<Mode>('editorial')

  const modes: { id: Mode; label: string }[] = [
    { id: 'editorial', label: c.toggleEditorial },
    { id: 'scan', label: c.toggleScan },
  ]

  return (
    <section id="perfil" data-band="light" className="band-light relative">
      <div className="relative z-10 px-5 py-24 md:px-10 md:py-36 lg:px-14 lg:py-44">
        <SectionHeading index="02" label={c.label} lines={c.title} />

        <div className="mt-12 grid grid-cols-12 gap-x-6 gap-y-12 md:mt-16">
          <div className="col-span-12 lg:col-span-7">
            <div role="group" aria-label={c.toggleAria} className="inline-flex border border-band p-1">
              {modes.map((item) => {
                const active = mode === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setMode(item.id)}
                    aria-pressed={active}
                    className={cn(
                      'label-mono relative h-10 px-4 transition-colors duration-300',
                      active ? 'text-[var(--band-bg)]' : 'text-band-muted hover:text-band',
                    )}
                  >
                    {active ? (
                      <motion.span
                        layoutId="scan-indicator"
                        className="absolute inset-0 bg-[var(--band-ink)]"
                        transition={SPRING_LAYOUT}
                        aria-hidden
                      />
                    ) : null}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                )
              })}
            </div>

            <div className="mt-8 min-h-[300px] md:min-h-[250px]">
              <AnimatePresence mode="wait" initial={false}>
                {mode === 'editorial' ? (
                  <motion.div
                    key="editorial"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.35, ease: EASE_PRIMARY }}
                  >
                    {c.paragraphs.map((paragraph, index) => (
                      <p
                        key={index}
                        className={cn(
                          'max-w-[60ch] leading-relaxed',
                          index === 0
                            ? 'text-lg text-band md:text-xl'
                            : 'mt-5 text-base text-band-muted md:text-lg',
                        )}
                      >
                        {paragraph}
                      </p>
                    ))}
                  </motion.div>
                ) : (
                  <motion.dl
                    key="scan"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.35, ease: EASE_PRIMARY }}
                  >
                    {c.scan.map((row, index) => (
                      <div
                        key={row.k}
                        className={cn(
                          'grid grid-cols-12 gap-x-4 gap-y-1 border-t border-band py-5',
                          index === c.scan.length - 1 && 'border-b',
                        )}
                      >
                        <dt className="label-mono col-span-12 text-band-muted md:col-span-3">
                          {row.k}
                        </dt>
                        <dd className="col-span-12 font-display text-xl leading-snug tracking-[-0.015em] text-band md:col-span-9 md:text-2xl">
                          {row.v}
                        </dd>
                      </div>
                    ))}
                  </motion.dl>
                )}
              </AnimatePresence>
            </div>
          </div>

          <aside className="col-span-12 lg:col-span-4 lg:col-start-9">
            <p className="label-mono border-b border-band pb-4 text-band-muted">{c.sheetTitle}</p>
            <dl>
              {c.sheet.map((row) => (
                <div key={row.k} className="grid grid-cols-12 gap-x-4 border-b border-band py-3.5">
                  <dt className="label-mono col-span-4 text-band-muted">{row.k}</dt>
                  <dd className="col-span-8 text-sm leading-snug text-band">{row.v}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  )
}
