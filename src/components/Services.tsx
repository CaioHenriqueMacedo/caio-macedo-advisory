'use client'

import Image from 'next/image'
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  type Variants,
} from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { copy } from '@/src/data/copy'
import { cn } from '@/lib/utils'
import { useLocale } from './LocaleProvider'
import { CinemaMask, EASE_SECONDARY } from './MotionPrimitives'
import { ScrollSettle } from './ScrollChoreography'

const CARD_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_SECONDARY } },
}

const SNAP = { type: 'spring', stiffness: 240, damping: 34 } as const

const nearestIndex = (values: number[], position: number) =>
  values.reduce(
    (best, offset, index) =>
      Math.abs(offset - position) < Math.abs(values[best] - position) ? index : best,
    0,
  )

export function Services() {
  const { locale } = useLocale()
  const c = copy[locale].services
  const reduced = useReducedMotion()
  const [dragEnabled, setDragEnabled] = useState(false)

  // Dragging is decided from the user's motion preference, which is unknown during SSR.
  // Enabling it only after mount keeps the first client render identical to the server HTML.
  useEffect(() => {
    setDragEnabled(!reduced)
  }, [reduced])

  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLUListElement>(null)
  const x = useMotionValue(0)
  const [maxDrag, setMaxDrag] = useState(0)
  const [stops, setStops] = useState<number[]>([])
  const [cardOffsets, setCardOffsets] = useState<number[]>([])
  const [currentStop, setCurrentStop] = useState(0)
  const [activeCard, setActiveCard] = useState(0)

  const measure = useCallback(() => {
    const viewport = viewportRef.current
    const track = trackRef.current
    if (!viewport || !track) return
    const cards = Array.from(track.querySelectorAll<HTMLElement>('[data-service-card]'))
    const overflow = Math.max(track.scrollWidth - viewport.clientWidth, 0)

    // Every rest position keeps the rail's left gutter, so each card aligns with the
    // page margin. The last card is clamped to the end of the rail; near-duplicate end
    // positions (a short leftover drag) are dropped so the arrows never nudge the rail.
    const gutter = cards[0]?.offsetLeft ?? 0
    const raw = cards.map((card, index) =>
      index === 0 ? 0 : Math.max(0, Math.min(card.offsetLeft - gutter, overflow)),
    )
    const next: number[] = []
    raw.forEach((offset) => {
      if (!next.some((value) => Math.abs(value - offset) < 48)) next.push(offset)
    })

    setMaxDrag(overflow)
    setStops(next)
    setCardOffsets(raw)

    if (next.length) {
      const position = -x.get()
      const nearest = next.reduce(
        (best, offset) => (Math.abs(offset - position) < Math.abs(best - position) ? offset : best),
        next[0],
      )
      if (Math.abs(nearest - position) > 1) animate(x, -nearest, SNAP)
    }
  }, [x])

  useEffect(() => {
    measure()
    const viewport = viewportRef.current
    const track = trackRef.current
    if (!viewport || !track) return
    const observer = new ResizeObserver(measure)
    observer.observe(viewport)
    observer.observe(track)
    return () => observer.disconnect()
  }, [measure])

  useEffect(() => {
    if (x.get() < -maxDrag) animate(x, -maxDrag, SNAP)
  }, [maxDrag, x])

  useMotionValueEvent(x, 'change', (value) => {
    if (!stops.length || !cardOffsets.length) return
    const position = -value
    setCurrentStop(nearestIndex(stops, position))
    // The clamped end position is shared by the last cards, so the final card owns the
    // last dot once the rail reaches the end.
    const atRailEnd = maxDrag > 0 && position >= maxDrag - 1
    setActiveCard(atRailEnd ? cardOffsets.length - 1 : nearestIndex(cardOffsets, position))
  })

  const goTo = useCallback(
    (index: number) => {
      if (!stops.length) return
      const clamped = Math.max(0, Math.min(index, stops.length - 1))
      animate(x, -stops[clamped], SNAP)
    },
    [stops, x],
  )

  const handleDragEnd = useCallback(() => {
    if (!stops.length) return
    animate(x, -stops[nearestIndex(stops, -x.get())], SNAP)
  }, [stops, x])

  const hasOverflow = maxDrag > 0
  const atStart = !hasOverflow || currentStop === 0
  const atEnd = !hasOverflow || currentStop === stops.length - 1

  return (
    <section id="servicos" data-band="dark" className="band-dark relative overflow-hidden">
      <div className="grain" aria-hidden />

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

        <div className="mt-8 grid grid-cols-12 gap-x-6 gap-y-6 md:mt-12">
          <CinemaMask
            as="h2"
            lines={c.title}
            stagger={0.09}
            className="display-statement col-span-12 text-band lg:col-span-8"
          />
          <p className="col-span-12 max-w-[38ch] text-base leading-relaxed text-band-muted lg:col-span-4 lg:justify-self-end lg:pt-2 lg:text-right">
            {c.subtitle}
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-band pt-5 md:mt-14">
          <p className="label-mono flex items-center gap-3 text-band-muted">
            <span aria-hidden className="inline-block h-px w-6 bg-hair-dark" />
            {c.dragHint}
          </p>

          <div className="flex items-center gap-6">
            <p className="sr-only" aria-live="polite">
              {`${c.carouselLabel}: ${c.items[Math.min(activeCard, c.items.length - 1)].title}`}
            </p>
            <div aria-hidden className="flex items-center gap-1.5">
              {c.items.map((item, index) => (
                <span
                  key={item.title}
                  className={cn(
                    'h-[2px] w-6 transition-colors duration-300',
                    index === activeCard ? 'bg-crimson' : 'bg-hair-dark',
                  )}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => goTo(currentStop - 1)}
                disabled={atStart}
                aria-label={c.prevAria}
                className="flex size-11 items-center justify-center border border-band text-band transition-colors duration-300 enabled:hover:border-crimson enabled:hover:bg-crimson disabled:opacity-30"
              >
                <ArrowLeft aria-hidden className="size-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => goTo(currentStop + 1)}
                disabled={atEnd}
                aria-label={c.nextAria}
                className="flex size-11 items-center justify-center border border-band text-band transition-colors duration-300 enabled:hover:border-crimson enabled:hover:bg-crimson disabled:opacity-30"
              >
                <ArrowRight aria-hidden className="size-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <ScrollSettle driftY={-18} offset={['start end', 'center center']}>
        <motion.div
          ref={viewportRef}
          className="relative z-10 overflow-hidden pb-24 pt-10 md:pb-36 md:pt-14"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
      >
        <motion.ul
          ref={trackRef}
          style={{ x }}
          drag={dragEnabled ? 'x' : false}
          dragConstraints={{ left: -maxDrag, right: 0 }}
          dragElastic={0.06}
          dragMomentum={false}
          onDragEnd={handleDragEnd}
          className="relative flex w-max cursor-grab touch-pan-y select-none gap-4 px-5 active:cursor-grabbing md:gap-5 md:px-10 lg:px-14"
          aria-label={c.carouselLabel}
        >
          {c.items.map((item) => (
            <motion.li
              key={item.title}
              data-service-card
              variants={CARD_VARIANTS}
              className="group relative flex w-[78vw] shrink-0 flex-col border border-band bg-band-surface sm:w-[400px] lg:w-[440px]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  draggable={false}
                  sizes="(min-width: 1024px) 440px, (min-width: 640px) 400px, 78vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent"
                />
              </div>

              <div className="flex flex-1 flex-col p-6 md:p-7">
                <span className="label-mono text-band-muted">{item.tag}</span>
                <h3 className="mt-3 overflow-visible text-pretty font-display text-[1.7rem] leading-[1.14] tracking-[-0.035em] text-band">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-[36ch] text-base leading-relaxed text-band-muted">
                  {item.body}
                </p>
                <a
                  href="#contato"
                  draggable={false}
                  aria-label={`${c.openItemAria} ${item.title}`}
                  className="label-mono mt-auto inline-flex items-center gap-2 self-start pt-8 text-band"
                >
                  <span className="border-b border-transparent pb-0.5 transition-colors duration-300 group-hover:border-crimson">
                    {c.itemCta}
                  </span>
                  <ArrowUpRight aria-hidden className="size-3.5 text-rust" strokeWidth={1.5} />
                </a>
              </div>

              <span
                aria-hidden
                className={cn(
                  'absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-crimson',
                  'transition-transform duration-500 ease-out group-hover:scale-x-100',
                )}
              />
            </motion.li>
          ))}
        </motion.ul>
        </motion.div>
      </ScrollSettle>
    </section>
  )
}
