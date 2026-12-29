'use client'

import { motion } from 'framer-motion'
import { copy } from '@/src/data/copy'
import { stackGroups } from '@/src/data/portfolio'
import { useLocale } from './LocaleProvider'
import { EASE_SECONDARY } from './MotionPrimitives'
import { SectionHeading } from './SectionHeading'

export function StackMatrix() {
  const { locale } = useLocale()
  const c = copy[locale].stack

  return (
    <section id="stack" data-band="dark" className="band-dark relative">
      <div className="grain" aria-hidden />

      <div className="relative z-10 px-5 py-24 md:px-10 md:py-36 lg:px-14 lg:py-44">
        <SectionHeading index="05" label={c.label} lines={c.title} lead={c.lead} />

        <div className="mt-12 md:mt-16">
          {stackGroups.map((group, groupIndex) => (
            <motion.div
              key={group.index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.65,
                ease: EASE_SECONDARY,
                delay: (groupIndex % 2) * 0.05,
              }}
              className="grid grid-cols-12 gap-x-6 gap-y-5 border-t border-band py-8 last:border-b md:py-10"
            >
              <div className="col-span-12 md:col-span-3">
                <p className="label-mono text-band-muted">({group.index})</p>
                <h3 className="mt-3 font-display text-2xl leading-[1.05] tracking-[-0.03em] text-band md:text-[1.7rem]">
                  {group.title[locale]}
                </h3>
                <p className="mt-3 max-w-[30ch] text-sm leading-relaxed text-band-muted">
                  {group.desc[locale]}
                </p>
              </div>

              <ul className="col-span-12 grid grid-cols-2 border-l border-t border-band sm:grid-cols-3 md:col-span-9 xl:grid-cols-4">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="group flex items-center gap-2.5 border-b border-r border-band px-4 py-4 transition-colors duration-300 hover:bg-graphite-raised"
                  >
                    <span
                      aria-hidden
                      className="size-1.5 shrink-0 bg-muted-dark opacity-40 transition-opacity duration-300 group-hover:bg-rust group-hover:opacity-100"
                    />
                    <span className="font-mono text-[0.7rem] uppercase leading-relaxed tracking-[0.08em] text-band">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <p className="label-mono mt-6 flex max-w-[64ch] items-start gap-3 leading-relaxed text-band-muted">
          <span aria-hidden className="mt-1.5 size-2 shrink-0 bg-crimson" />
          {c.note}
        </p>
      </div>
    </section>
  )
}
