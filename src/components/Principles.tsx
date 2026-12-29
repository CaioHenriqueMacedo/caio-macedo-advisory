'use client'

import { motion } from 'framer-motion'
import { copy } from '@/src/data/copy'
import { useLocale } from './LocaleProvider'
import { EASE_SECONDARY } from './MotionPrimitives'
import { SectionHeading } from './SectionHeading'

export function Principles() {
  const { locale } = useLocale()
  const c = copy[locale].principles

  return (
    <section id="principios" data-band="dark" className="band-dark relative">
      <div className="grain" aria-hidden />

      <div className="relative z-10 px-5 py-24 md:px-10 md:py-36 lg:px-14 lg:py-44">
        <SectionHeading index="03" label={c.label} lines={c.title} lead={c.lead} />

        <ol className="mt-12 md:mt-16">
          {c.items.map((item, index) => (
            <motion.li
              key={item.n}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.7,
                ease: EASE_SECONDARY,
                delay: (index % 2) * 0.06,
              }}
              className="group border-t border-band last:border-b"
            >
              <div className="grid grid-cols-12 gap-x-6 gap-y-4 py-8 md:py-12">
                <div className="col-span-12 flex items-center gap-3 md:col-span-1 md:items-start md:pt-3">
                  <span
                    aria-hidden
                    className="hidden size-2 bg-crimson opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:block"
                  />
                  <span className="label-mono text-band-muted">({item.n})</span>
                </div>

                <div className="col-span-12 md:col-span-5">
                  <h3 className="font-display text-3xl leading-[1.02] tracking-[-0.035em] text-band transition-transform duration-500 md:translate-x-0 md:text-4xl md:group-hover:translate-x-2 lg:text-[2.65rem]">
                    {item.title}
                  </h3>
                </div>

                <p className="col-span-12 max-w-[54ch] text-base leading-relaxed text-band-muted md:col-span-4">
                  {item.body}
                </p>

                <span className="label-mono col-span-12 text-band-muted md:col-span-2 md:pt-2 md:text-right">
                  {item.tag}
                </span>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
