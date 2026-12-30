'use client'

import { motion } from 'framer-motion'
import { copy } from '@/src/data/copy'
import { useLocale } from './LocaleProvider'
import { CinemaMask, EASE_SECONDARY } from './MotionPrimitives'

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
              className="font-display text-[clamp(2.1rem,3.3vw,3.5rem)] font-semibold leading-[0.96] tracking-[-0.04em] text-band"
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease: EASE_SECONDARY }}
              className="mt-8 max-w-[44ch] text-base leading-relaxed text-band-muted md:text-lg"
            >
              {c.lead}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease: EASE_SECONDARY, delay: 0.08 }}
              className="mt-10 max-w-[44ch] border border-band bg-paper-sunk p-5"
            >
              <p className="label-mono flex items-center gap-2.5 text-band-muted">
                <span aria-hidden className="size-1.5 shrink-0 bg-crimson" />
                {c.degreeLabel}
              </p>
              <p className="mt-3 font-display text-lg leading-tight tracking-[-0.02em] text-band md:text-xl">
                {c.degreeTitle}
              </p>
              <p className="label-mono mt-2 text-band-muted">{c.degreeMeta}</p>
            </motion.div>
          </div>

          <div className="lg:col-span-7">
            <p className="label-mono border-b border-band pb-3 text-band-muted">
              {c.pillarsLabel}
            </p>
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
                      className="mt-2.5 hidden size-2 shrink-0 bg-crimson opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:inline-block"
                    />
                    <div>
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
        <div className="overflow-hidden py-6">
          <div className="marquee-track flex w-max items-center">
            {[0, 1].map((copyIndex) => (
              <ul
                key={copyIndex}
                aria-hidden={copyIndex === 1 ? true : undefined}
                className={
                  copyIndex === 1
                    ? 'marquee-clone flex shrink-0 items-center'
                    : 'flex shrink-0 items-center'
                }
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
      </div>
    </section>
  )
}
