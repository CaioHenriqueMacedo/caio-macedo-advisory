'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { copy } from '@/src/data/copy'
import { useLocale } from './LocaleProvider'
import { CinemaMask, EASE_SECONDARY } from './MotionPrimitives'

export function StrategicAI() {
  const { locale } = useLocale()
  const c = copy[locale].strategic
  const reduced = useReducedMotion()

  return (
    <section id="ia-estrategica" data-band="light" className="band-light relative">
      <div className="relative z-10 px-5 pt-24 md:px-10 md:pt-36 lg:px-14 lg:pt-44">
        <div className="flex items-center gap-4 border-b border-band pb-4">
          <span className="label-mono text-band-muted">({c.section})</span>
          <span className="label-mono text-band">{c.tag}</span>
          <span
            aria-hidden
            className="h-px flex-1"
            style={{ backgroundColor: 'var(--band-border)' }}
          />
          <span aria-hidden className="size-2 bg-crimson" />
        </div>

        <CinemaMask
          as="h2"
          lines={c.lines}
          stagger={0.09}
          className="display-statement mt-10 max-w-[19ch] text-band md:mt-14"
        />

        <div className="mt-14 grid grid-cols-12 gap-x-6 gap-y-12 md:mt-20">
          <div className="col-span-12 lg:col-span-5">
            {c.lead.map((paragraph, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, ease: EASE_SECONDARY, delay: index * 0.08 }}
                className={
                  index === 0
                    ? 'max-w-[42ch] text-lg leading-relaxed text-band md:text-xl'
                    : 'mt-5 max-w-[52ch] text-base leading-relaxed text-band-muted md:text-lg'
                }
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <p className="label-mono border-b border-band pb-3 text-band-muted">
              {c.pillarsLabel}
            </p>
            <ol>
              {c.pillars.map((pillar, index) => (
                <motion.li
                  key={pillar.n}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.7, ease: EASE_SECONDARY, delay: index * 0.07 }}
                  className="group border-b border-band"
                >
                  <div className="grid grid-cols-12 gap-x-4 gap-y-2 py-6 md:py-7">
                    <span className="label-mono col-span-2 flex items-start gap-2 pt-1.5 text-band-muted md:col-span-1">
                      <span
                        aria-hidden
                        className="mt-1 hidden size-2 bg-crimson opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:inline-block"
                      />
                      ({pillar.n})
                    </span>
                    <div className="col-span-10 md:col-span-11">
                      <h3 className="font-display text-2xl leading-[1.05] tracking-[-0.035em] text-band md:text-[1.85rem]">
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
          </div>
        </div>
      </div>

      <div
        role="group"
        aria-label={c.marqueeLabel}
        className="marquee relative mt-20 border-y border-band md:mt-28 lg:mt-36"
      >
        {reduced ? (
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-3 px-5 py-6 md:px-10 lg:px-14">
            {c.marquee.map((item) => (
              <li key={item} className="flex items-center gap-8">
                <span className="font-display text-2xl font-medium uppercase tracking-[-0.03em] text-band md:text-3xl">
                  {item}
                </span>
                <span aria-hidden className="size-2 bg-crimson" />
              </li>
            ))}
          </ul>
        ) : (
          <div className="overflow-hidden py-6">
            <div className="marquee-track flex w-max items-center">
              {[0, 1].map((copyIndex) => (
                <ul
                  key={copyIndex}
                  aria-hidden={copyIndex === 1 ? true : undefined}
                  className="flex shrink-0 items-center"
                >
                  {c.marquee.map((item) => (
                    <li key={item} className="flex items-center">
                      <span className="font-display text-2xl font-medium uppercase tracking-[-0.03em] text-band md:text-3xl">
                        {item}
                      </span>
                      <span aria-hidden className="mx-8 size-2 bg-crimson md:mx-12" />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
