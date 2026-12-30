'use client'

import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { copy } from '@/src/data/copy'
import { cases, categoryLabels, type CaseLinkKey, type PortfolioCase } from '@/src/data/portfolio'
import { Blueprint } from './Blueprint'
import { CaseCover } from './CaseCover'
import { useLocale } from './LocaleProvider'
import { EASE_PRIMARY, EASE_SECONDARY } from './MotionPrimitives'

interface DossierProps {
  item: PortfolioCase
  onClose: () => void
  onNavigate: (direction: 1 | -1) => void
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'

export function Dossier({ item, onClose, onNavigate }: DossierProps) {
  const { locale } = useLocale()
  const c = copy[locale].dossier
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  const total = cases.length
  const position = Math.max(
    cases.findIndex((entry) => entry.slug === item.slug),
    0,
  )
  const prevCase = cases[(position - 1 + total) % total]
  const nextCase = cases[(position + 1) % total]

  useEffect(() => {
    const timer = window.setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 90)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        onNavigate(-1)
        return
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        onNavigate(1)
        return
      }
      if (event.key !== 'Tab') return
      const panel = panelRef.current
      if (!panel) return
      const nodes = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (node) => node.offsetParent !== null,
      )
      if (nodes.length === 0) return
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      const current = document.activeElement
      if (event.shiftKey) {
        if (current === first || !panel.contains(current)) {
          event.preventDefault()
          last.focus()
        }
      } else if (current === last || !panel.contains(current)) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [onClose, onNavigate])

  const metaRows = [
    { k: c.labels.role, v: item.role[locale] },
    { k: c.labels.org, v: item.org[locale] },
    { k: c.labels.period, v: item.period[locale] },
    { k: c.labels.category, v: categoryLabels[item.category][locale] },
    { k: c.labels.classification, v: item.nda ? c.ndaTag : c.publicTag },
    { k: c.labels.context, v: item.context[locale] },
  ]

  const linkSlots: Array<{ key: CaseLinkKey; label: string; href?: string }> = []
  if (item.demo) linkSlots.push({ key: 'demo', label: c.demo, href: item.demo })
  if (item.github) linkSlots.push({ key: 'github', label: c.github, href: item.github })
  for (const key of item.pendingLinks ?? []) {
    if (linkSlots.some((slot) => slot.key === key)) continue
    linkSlots.push({ key, label: key === 'demo' ? c.demo : c.github })
  }

  return (
    <div className="fixed inset-0 z-[80]">
      <motion.div
        aria-hidden
        className="absolute inset-0 bg-obsidian/75"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4, ease: EASE_PRIMARY }}
        onClick={onClose}
      />

      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`dossier-title-${item.slug}`}
        className="band-light absolute inset-y-0 right-0 flex w-full flex-col border-l border-band bg-paper md:w-[min(860px,84vw)] lg:w-[min(900px,72vw)]"
        initial={{ clipPath: 'inset(0 0 0 100%)' }}
        animate={{ clipPath: 'inset(0 0 0 0%)' }}
        exit={{ clipPath: 'inset(0 0 0 100%)' }}
        transition={{ duration: 0.72, ease: EASE_PRIMARY }}
      >
        <motion.div
          key={item.slug}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_SECONDARY, delay: 0.08 }}
          className="flex h-full min-h-0 flex-col"
        >
          <div className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-band px-4 md:px-6">
            <p className="label-mono text-band-muted">{c.kicker}</p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onNavigate(-1)}
                aria-label={c.prevAria}
                className="flex size-10 items-center justify-center border border-band text-band-muted transition-colors duration-300 hover:border-[var(--band-ink)] hover:text-band"
              >
                <ArrowLeft aria-hidden className="size-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => onNavigate(1)}
                aria-label={c.nextAria}
                className="flex size-10 items-center justify-center border border-band text-band-muted transition-colors duration-300 hover:border-[var(--band-ink)] hover:text-band"
              >
                <ArrowRight aria-hidden className="size-4" strokeWidth={1.5} />
              </button>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label={c.closeAria}
                className="label-mono ml-1 flex h-10 items-center gap-2 border border-band px-3 text-band transition-colors duration-300 hover:bg-[var(--band-ink)] hover:text-[var(--band-bg)]"
              >
                <span>{c.close}</span>
                <X aria-hidden className="size-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          <div className="scroll-slim min-h-0 flex-1 overflow-y-auto overscroll-contain">
            <article className="px-5 pb-16 pt-8 md:px-10 md:pb-20 md:pt-10 lg:px-12">
              <div className="label-mono flex flex-col gap-1.5 text-band-muted">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="text-band">{categoryLabels[item.category][locale]}</span>
                  <span aria-hidden className="h-3 w-px bg-hair-light" />
                  <span>{item.period[locale]}</span>
                </div>
                <span>{item.context[locale]}</span>
              </div>

              <h2
                id={`dossier-title-${item.slug}`}
                className="mt-5 max-w-[20ch] overflow-visible text-balance font-display text-[2.1rem] font-semibold uppercase leading-[1.12] tracking-[-0.045em] text-band md:text-[3.1rem]"
              >
                {item.title[locale]}
              </h2>

              <p className="mt-4 max-w-[52ch] text-base leading-snug text-band-muted">
                {item.role[locale]} — {item.org[locale]}
              </p>

              {item.nda ? (
                <p className="label-mono mt-5 flex items-center gap-2 text-band-muted">
                  <span aria-hidden className="size-2 bg-rust" />
                  {c.ndaTag}
                </p>
              ) : null}

              {linkSlots.length > 0 ? (
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  {linkSlots.map((slot) =>
                    slot.href ? (
                      <a
                        key={slot.key}
                        href={slot.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-hairline"
                      >
                        {slot.label}
                        <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.5} />
                      </a>
                    ) : (
                      <span key={slot.key} className="btn btn-slot">
                        {slot.label}
                        <span aria-hidden className="h-3 w-px bg-hair-light" />
                        <span>{c.linkPending}</span>
                      </span>
                    ),
                  )}
                </div>
              ) : null}

              <figure className="mt-8 md:mt-10">
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-band bg-obsidian">
                  <CaseCover item={item} locale={locale} />
                </div>
                <figcaption className="label-mono mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-band-muted">
                  <span>{c.labels.visual}</span>
                  <span className="flex items-center gap-2">
                    <span aria-hidden className="size-1.5 bg-crimson" />
                    {item.cover.mark || item.cover.preview
                      ? item.cover.wordmark[locale]
                      : c.editorialCredit}
                  </span>
                </figcaption>
              </figure>

              <dl className="mt-8 grid grid-cols-1 border-l border-t border-band sm:grid-cols-2 md:grid-cols-3">
                {metaRows.map((row) => (
                  <div key={row.k} className="border-b border-r border-band p-4">
                    <dt className="label-mono text-band-muted">{row.k}</dt>
                    <dd className="mt-2 text-sm leading-snug text-band">{row.v}</dd>
                  </div>
                ))}
              </dl>

              <section className="mt-12">
                <h3 className="label-mono border-b border-band pb-3 text-band-muted">
                  {c.labels.description}
                </h3>
                <div className="mt-5 flex flex-col gap-4">
                  {item.body.map((paragraph, index) => (
                    <p
                      key={index}
                      className="max-w-[60ch] text-base leading-relaxed text-band md:text-[1.05rem]"
                    >
                      {paragraph[locale]}
                    </p>
                  ))}
                </div>
              </section>

              <section className="mt-12">
                <h3 className="label-mono border-b border-band pb-3 text-band-muted">
                  {c.labels.scope}
                </h3>
                <ul className="mt-5">
                  {item.deliverables.map((deliverable, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-4 border-b border-band py-3 first:border-t"
                    >
                      <span aria-hidden className="mt-2 size-1.5 shrink-0 bg-crimson" />
                      <span className="text-base leading-snug text-band">
                        {deliverable[locale]}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="mt-12">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 border-b border-band pb-3">
                  <h3 className="label-mono text-band-muted">{c.labels.architecture}</h3>
                  <p className="label-mono text-band-muted">{item.stack.join(' · ')}</p>
                </div>

                <div className="bp-light mt-5 border border-band bg-paper p-3 md:p-5">
                  <div className="scroll-slim overflow-x-auto pb-2">
                    <div className="min-w-[620px]">
                      <Blueprint
                        blueprint={item.blueprint}
                        locale={locale}
                        ariaLabel={`${c.blueprintPrefix} ${item.title[locale]}`}
                        tone="light"
                      />
                    </div>
                  </div>
                </div>
                <p className="label-mono mt-2 text-band-muted md:hidden">{c.swipeHint}</p>

                <ul className="label-mono mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-band-muted">
                  {c.legend.map((entry) => (
                    <li key={entry.kind} className="flex items-center gap-2">
                      {entry.kind === 'node' ? (
                        <span aria-hidden className="size-3 border border-band bg-paper" />
                      ) : null}
                      {entry.kind === 'accent' ? (
                        <span aria-hidden className="size-3 bg-ink-light" />
                      ) : null}
                      {entry.kind === 'flow' ? (
                        <span aria-hidden className="flex items-center gap-1">
                          <span className="h-px w-4 bg-muted-light" />
                          <span className="size-1.5 bg-rust" />
                        </span>
                      ) : null}
                      {entry.label}
                    </li>
                  ))}
                </ul>
              </section>

              <nav
                aria-label={`${c.prev} / ${c.next}`}
                className="mt-14 grid grid-cols-1 gap-6 border-t border-band pt-6 sm:grid-cols-2"
              >
                <button
                  type="button"
                  onClick={() => onNavigate(-1)}
                  className="group flex flex-col items-start gap-2 text-left"
                >
                  <span className="label-mono flex items-center gap-2 text-band-muted">
                    <ArrowLeft
                      aria-hidden
                      className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5"
                      strokeWidth={1.5}
                    />
                    {c.prev}
                  </span>
                  <span className="font-display text-lg leading-tight tracking-[-0.02em] text-band md:text-xl">
                    {prevCase.title[locale]}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate(1)}
                  className="group flex flex-col items-start gap-2 text-left sm:items-end sm:text-right"
                >
                  <span className="label-mono flex items-center gap-2 text-band-muted">
                    {c.next}
                    <ArrowRight
                      aria-hidden
                      className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                      strokeWidth={1.5}
                    />
                  </span>
                  <span className="font-display text-lg leading-tight tracking-[-0.02em] text-band md:text-xl">
                    {nextCase.title[locale]}
                  </span>
                </button>
              </nav>
            </article>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
