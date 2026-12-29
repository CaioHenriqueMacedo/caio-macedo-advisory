'use client'

import { AnimatePresence, motion, useMotionValue } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { copy } from '@/src/data/copy'
import { cases, categoryLabels, type CaseCategory, type PortfolioCase } from '@/src/data/portfolio'
import { cn } from '@/lib/utils'
import { useLocale } from './LocaleProvider'
import {
  EASE_PRIMARY,
  FloatingPreview,
  SPRING_LAYOUT,
  useFinePointer,
} from './MotionPrimitives'
import { SectionHeading } from './SectionHeading'

type FilterId = 'todos' | CaseCategory

const FILTER_IDS: FilterId[] = ['todos', 'dados-ia', 'full-stack', 'automacao']
const PREVIEW_W = 320
const PREVIEW_H = 300

interface WorkIndexProps {
  onOpenCase: (slug: string, trigger: HTMLElement | null) => void
}

export function WorkIndex({ onOpenCase }: WorkIndexProps) {
  const { locale } = useLocale()
  const c = copy[locale].work
  const d = copy[locale].dossier
  const [filter, setFilter] = useState<FilterId>('todos')
  const [previewCase, setPreviewCase] = useState<PortfolioCase | null>(null)
  const [previewVisible, setPreviewVisible] = useState(false)
  const [portalReady, setPortalReady] = useState(false)
  const fine = useFinePointer()
  const px = useMotionValue(0)
  const py = useMotionValue(0)

  useEffect(() => {
    setPortalReady(true)
  }, [])

  useEffect(() => {
    if (!previewVisible) return
    const hide = () => setPreviewVisible(false)
    window.addEventListener('scroll', hide, { passive: true })
    return () => window.removeEventListener('scroll', hide)
  }, [previewVisible])

  const filtered = filter === 'todos' ? cases : cases.filter((item) => item.category === filter)

  const counts: Record<FilterId, number> = {
    todos: cases.length,
    'dados-ia': cases.filter((item) => item.category === 'dados-ia').length,
    'full-stack': cases.filter((item) => item.category === 'full-stack').length,
    automacao: cases.filter((item) => item.category === 'automacao').length,
  }

  const placePreview = useCallback(
    (clientX: number, clientY: number) => {
      const maxX = Math.max(window.innerWidth - PREVIEW_W - 16, 12)
      const maxY = Math.max(window.innerHeight - PREVIEW_H - 16, 12)
      px.set(Math.min(Math.max(clientX + 28, 12), maxX))
      py.set(Math.min(Math.max(clientY - 64, 12), maxY))
    },
    [px, py],
  )

  const handleEnter = (item: PortfolioCase) => (event: React.PointerEvent<HTMLAnchorElement>) => {
    if (!fine || event.pointerType !== 'mouse') return
    setPreviewCase(item)
    setPreviewVisible(true)
    placePreview(event.clientX, event.clientY)
  }

  const handleMove = (event: React.PointerEvent<HTMLAnchorElement>) => {
    if (!fine || event.pointerType !== 'mouse') return
    if (!previewVisible) setPreviewVisible(true)
    placePreview(event.clientX, event.clientY)
  }

  const handleLeave = () => {
    if (fine) setPreviewVisible(false)
  }

  return (
    <section id="trabalho" data-band="light" className="band-light relative">
      <div className="relative z-10 px-5 py-24 md:px-10 md:py-36 lg:px-14 lg:py-44">
        <SectionHeading index="04" label={c.label} lines={c.title} lead={c.lead} />

        <div className="mt-12 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 md:mt-16">
          <div role="group" aria-label={c.filterLabel} className="inline-flex flex-wrap border border-band p-1">
            {FILTER_IDS.map((id) => {
              const option = c.filters.find((entry) => entry.id === id)
              const active = filter === id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setFilter(id)}
                  aria-pressed={active}
                  className={cn(
                    'label-mono relative h-10 px-3 transition-colors duration-300 sm:px-4',
                    active ? 'text-[var(--band-bg)]' : 'text-band-muted hover:text-band',
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="work-filter"
                      className="absolute inset-0 bg-[var(--band-ink)]"
                      transition={SPRING_LAYOUT}
                      aria-hidden
                    />
                  ) : null}
                  <span className="relative z-10">
                    {option?.label ?? id}
                    <span className="ml-1.5 tabular-nums opacity-60">
                      {String(counts[id]).padStart(2, '0')}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>

          <p className="label-mono hidden items-center gap-3 text-band-muted md:flex">
            <span className="tabular-nums text-band">
              {String(filtered.length).padStart(2, '0')}
            </span>
            {c.resultsLabel}
            <span aria-hidden className="mx-1 h-3 w-px bg-hair-light" />
            {c.hint}
          </p>
          <p role="status" className="sr-only">
            {String(filtered.length).padStart(2, '0')} {c.resultsLabel}
          </p>
        </div>

        <ul className="mt-10 md:mt-12">
          <AnimatePresence initial={false} mode="popLayout">
            {filtered.map((item) => (
              <motion.li
                key={item.slug}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  layout: { duration: 0.45, ease: EASE_PRIMARY },
                  opacity: { duration: 0.2 },
                }}
                className="border-t border-band last:border-b"
              >
                <a
                  href={`?case=${item.slug}`}
                  data-cursor="view"
                  aria-label={`${c.open}: ${item.title[locale]} — ${item.org[locale]}`}
                  onClick={(event) => {
                    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0)
                      return
                    event.preventDefault()
                    setPreviewVisible(false)
                    onOpenCase(item.slug, event.currentTarget)
                  }}
                  onPointerEnter={handleEnter(item)}
                  onPointerMove={handleMove}
                  onPointerLeave={handleLeave}
                  className="group block w-full text-left"
                >
                  <div className="grid grid-cols-12 items-baseline gap-x-4 gap-y-3 py-6 md:py-8">
                    <span className="label-mono col-span-2 flex items-center gap-2 text-band-muted lg:col-span-1">
                      <span
                        aria-hidden
                        className="hidden size-2 bg-crimson opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 lg:inline-block"
                      />
                      ({item.index})
                    </span>

                    <h3 className="display-row col-span-10 text-band transition-transform duration-500 ease-out group-hover:translate-x-2 lg:col-span-6 lg:group-hover:translate-x-4">
                      {item.title[locale]}
                    </h3>

                    <span className="col-span-5 flex flex-wrap items-center gap-x-3 gap-y-1 lg:col-span-2">
                      <span className="label-mono text-band-muted">
                        {categoryLabels[item.category][locale]}
                      </span>
                      {item.nda ? (
                        <span className="label-mono flex items-center gap-1.5 text-band-muted">
                          <span aria-hidden className="size-1.5 bg-rust" />
                          {c.ndaShort}
                        </span>
                      ) : null}
                    </span>

                    <span className="label-mono col-span-5 whitespace-nowrap text-band-muted lg:col-span-2">
                      {item.period[locale]}
                    </span>

                    <span className="col-span-2 flex justify-end lg:col-span-1">
                      <span className="flex size-10 items-center justify-center border border-transparent text-band-muted transition-colors duration-300 group-hover:border-band group-hover:text-band">
                        <ArrowUpRight
                          aria-hidden
                          className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          strokeWidth={1.5}
                        />
                      </span>
                    </span>
                  </div>
                </a>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>

      {portalReady
        ? createPortal(
            <FloatingPreview visible={fine && previewVisible} x={px} y={py}>
              {previewCase ? (
                <div className="band-dark w-[320px] border border-hair-dark bg-obsidian p-5 text-band">
                  <div className="label-mono flex items-center justify-between gap-3 text-band-muted">
                    <span>
                      ({previewCase.index}) — {categoryLabels[previewCase.category][locale]}
                    </span>
                    <span className="tabular-nums">{previewCase.period[locale]}</span>
                  </div>

                  <p className="mt-5 font-display text-[1.7rem] font-medium leading-[1.02] tracking-[-0.035em] text-band">
                    {previewCase.title[locale]}
                  </p>
                  <p className="mt-2 text-sm leading-snug text-band-muted">{previewCase.org[locale]}</p>

                  <div className="mt-5 h-px w-full bg-hair-dark" />

                  <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5">
                    {previewCase.stack.slice(0, 4).map((tool) => (
                      <span key={tool} className="label-mono text-band-muted">
                        {tool}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-hair-dark pt-4">
                    {previewCase.nda ? (
                      <span className="label-mono text-rust">{d.ndaTag}</span>
                    ) : (
                      <span className="label-mono text-band-muted">{d.publicTag}</span>
                    )}
                    <span className="label-mono flex items-center gap-2 text-band">
                      {c.open}
                      <ArrowUpRight aria-hidden className="size-3.5" strokeWidth={1.5} />
                    </span>
                  </div>
                </div>
              ) : null}
            </FloatingPreview>,
            document.body,
          )
        : null}
    </section>
  )
}
