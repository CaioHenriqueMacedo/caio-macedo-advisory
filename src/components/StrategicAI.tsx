'use client'

import { motion } from 'framer-motion'
import { copy } from '@/src/data/copy'
import { useLocale } from './LocaleProvider'
import { CinemaMask, EASE_SECONDARY } from './MotionPrimitives'
import { ScrollDrift, ScrollSettle } from './ScrollChoreography'

export function StrategicAI() {
  const { locale } = useLocale()
  const c = copy[locale].strategic

  return (
    <section id="ia-estrategica" data-band="light" className="band-light relative">
      <div className="relative z-10 px-5 pt-24 md:px-10 md:pt-36 lg:px-14 lg:pt-44">
        <div className="flex items-center gap-4 border-b border-band pb-4">
          <span className="label-mono text-band">{c.tag}</span>
          <span
            aria-hidden
            className="h-px flex-1"
            style={{ backgroundColor: 'var(--band-border)' }}
          />
          <span aria-hidden className="size-2 bg-crimson" />
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-12 md:mt-14 lg:grid-cols-12">
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <CinemaMask
              as="h2"
              lines={c.lines}
              stagger={0.09}
              className="overflow-visible font-display text-[clamp(2.1rem,3.3vw,3.5rem)] font-semibold leading-[1.14] tracking-[-0.04em] text-band"
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease: EASE_SECONDARY }}
              className="mt-8 max-w-[48ch] text-base leading-relaxed text-band-muted md:text-lg"
            >
              {c.lead}
            </motion.p>
          </div>

          <div className="lg:col-span-7">
            <p className="label-mono border-b border-band pb-3 text-band-muted">
              {c.pillarsLabel}
            </p>
            <ScrollSettle scaleFrom={0.975} driftY={-14} offset={['start end', 'center center']}>
              <ol>
                {c.pillars.map((pillar, index) => (
                  <motion.li
                    key={pillar.title}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.7, ease: EASE_SECONDARY, delay: index * 0.07 }}
                    className="group border-b border-band"
                  >
                    <div className="flex items-start gap-4 py-6 md:py-8">
                      <span
                        aria-hidden
                        className="mt-[0.8em] hidden size-2 shrink-0 bg-crimson opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:inline-block"
                      />
                      <div>
                        <h3 className="overflow-visible font-display text-2xl leading-[1.14] tracking-[-0.035em] text-band md:text-[1.85rem]">
                          {pillar.title}
                        </h3>
                        <p className="mt-2 max-w-[52ch] text-base leading-relaxed text-band-muted">
                          {pillar.body}
                        </p>
                      </div>
                    </div>
                  </motion.li>
                ))}
              </ol>
            </ScrollSettle>
          </div>
        </div>
      </div>

      <div
        role="group"
        aria-label={c.marqueeLabel}
        className="relative mt-20 overflow-hidden whitespace-nowrap border-y border-band bg-paper md:mt-28 lg:mt-36"
      >
        <ScrollDrift driftX={22}>
          <div className="overflow-hidden whitespace-nowrap py-6">
            <div className="portfolio-marquee-track items-center whitespace-nowrap">
              {[0, 1].map((copyIndex) => (
                <ul
                  key={copyIndex}
                  aria-hidden={copyIndex === 1 ? true : undefined}
                  className="flex shrink-0 items-center whitespace-nowrap"
                >
                  {c.marquee.map((item) => (
                    <li key={item} className="flex shrink-0 items-center whitespace-nowrap">
                      <span className="font-display text-2xl font-medium uppercase leading-[1.12] tracking-[-0.03em] text-band md:text-3xl">
                        {item}
                      </span>
                      <span aria-hidden className="mx-8 size-2 shrink-0 bg-crimson md:mx-12" />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </ScrollDrift>
      </div>
    </section>
  )
}
