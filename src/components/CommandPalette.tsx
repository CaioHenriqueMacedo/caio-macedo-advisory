'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { CornerDownLeft, Search, X } from 'lucide-react'
import {
  Fragment,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react'
import { copy } from '@/src/data/copy'
import { PROFILE, cases, categoryLabels, certificates, education } from '@/src/data/portfolio'
import { cn } from '@/lib/utils'
import { useLocale } from './LocaleProvider'
import { EASE_PRIMARY } from './MotionPrimitives'

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
  onOpenCase: (slug: string) => void
  onDownloadSummary: () => void
  onToggleLocale: () => void
  onCopyEmail: () => Promise<boolean>
}

type GroupId = 'sections' | 'cases' | 'credentials' | 'actions'

interface PaletteEntry {
  id: string
  group: GroupId
  label: string
  meta: string
  run: () => void | Promise<void>
}

const normalize = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

export function CommandPalette({
  open,
  onClose,
  onOpenCase,
  onDownloadSummary,
  onToggleLocale,
  onCopyEmail,
}: CommandPaletteProps) {
  const { locale } = useLocale()
  const c = copy[locale].palette
  const status = copy[locale].status
  const nav = copy[locale].header.nav
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [feedback, setFeedback] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  const entries = useMemo<PaletteEntry[]>(() => {
    const goToSection = (id: string) => {
      onClose()
      window.requestAnimationFrame(() => {
        const target = document.getElementById(id)
        if (!target) return
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
      })
    }

    const sections: PaletteEntry[] = nav.map((item) => ({
      id: `section-${item.id}`,
      group: 'sections',
      label: item.label,
      meta: '',
      run: () => goToSection(item.id),
    }))

    const caseEntries: PaletteEntry[] = cases.map((item) => ({
      id: `case-${item.slug}`,
      group: 'cases',
      label: item.title[locale],
      meta: categoryLabels[item.category][locale],
      run: () => onOpenCase(item.slug),
    }))

    const credentialEntries: PaletteEntry[] = [
      ...education.map((item) => ({
        id: `education-${item.kind.pt}`,
        group: 'credentials' as const,
        label: item.title[locale],
        meta: item.org[locale],
        run: () => goToSection('formacao'),
      })),
      ...certificates.map((item) => ({
        id: `certificate-${item.title.pt}`,
        group: 'credentials' as const,
        label: item.title[locale],
        meta: item.org[locale],
        run: () => goToSection('formacao'),
      })),
    ]

    const actions: PaletteEntry[] = [
      {
        id: 'action-language',
        group: 'actions',
        label: c.actions.language,
        meta: 'PT / EN',
        run: () => {
          onToggleLocale()
          onClose()
        },
      },
      {
        id: 'action-summary',
        group: 'actions',
        label: c.actions.summary,
        meta: '.TXT',
        run: () => {
          onDownloadSummary()
          onClose()
        },
      },
      {
        id: 'action-email',
        group: 'actions',
        label: c.actions.email,
        meta: PROFILE.email,
        run: async () => {
          const ok = await onCopyEmail()
          setFeedback(ok ? status.emailCopied : status.emailCopyError)
          window.setTimeout(onClose, 850)
        },
      },
      {
        id: 'action-top',
        group: 'actions',
        label: c.actions.top,
        meta: '',
        run: () => {
          onClose()
          const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
          window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
        },
      },
    ]

    return [...sections, ...caseEntries, ...credentialEntries, ...actions]
  }, [c, locale, nav, onClose, onCopyEmail, onDownloadSummary, onOpenCase, onToggleLocale, status])

  const normalizedQuery = normalize(query.trim())
  const filtered = useMemo(
    () =>
      normalizedQuery
        ? entries.filter((entry) => normalize(`${entry.label} ${entry.meta}`).includes(normalizedQuery))
        : entries,
    [entries, normalizedQuery],
  )

  useEffect(() => {
    if (!open) return
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null
    setQuery('')
    setActiveIndex(0)
    setFeedback(null)
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60)
    return () => {
      window.clearTimeout(timer)
      const previous = previousFocusRef.current
      if (previous && document.contains(previous)) previous.focus({ preventScroll: true })
    }
  }, [open])

  useEffect(() => {
    setActiveIndex(0)
  }, [normalizedQuery])

  useEffect(() => {
    if (!open) return
    const node = listRef.current?.querySelector<HTMLElement>(`[data-index="${activeIndex}"]`)
    node?.scrollIntoView({ block: 'nearest' })
  }, [activeIndex, open, filtered.length])

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
      return
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((index) => (filtered.length ? (index + 1) % filtered.length : 0))
      return
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((index) =>
        filtered.length ? (index - 1 + filtered.length) % filtered.length : 0,
      )
      return
    }
    if (event.key === 'Enter') {
      event.preventDefault()
      const entry = filtered[Math.min(activeIndex, filtered.length - 1)]
      if (entry) void entry.run()
      return
    }
    if (event.key === 'Tab') {
      const dialog = dialogRef.current
      if (!dialog) return
      const nodes = Array.from(dialog.querySelectorAll<HTMLElement>('button, input, a[href]')).filter(
        (node) => node.offsetParent !== null,
      )
      if (nodes.length === 0) return
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      const current = document.activeElement
      if (event.shiftKey && (current === first || !dialog.contains(current))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && current === last) {
        event.preventDefault()
        first.focus()
      }
    }
  }

  const groupTitle = (group: GroupId) =>
    group === 'sections'
      ? c.sectionsTitle
      : group === 'cases'
        ? c.casesTitle
        : group === 'credentials'
          ? c.credentialsTitle
          : c.actionsTitle

  let lastGroup: GroupId | null = null

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="palette"
          className="fixed inset-0 z-[90]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: EASE_PRIMARY }}
        >
          <div aria-hidden className="absolute inset-0 bg-obsidian/80" onClick={onClose} />

          <div className="relative flex h-full items-start justify-center px-4 pt-[12vh] md:pt-[14vh]">
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label={c.title}
              onKeyDown={handleKeyDown}
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 10, opacity: 0 }}
              transition={{ duration: 0.34, ease: EASE_PRIMARY }}
              className="band-dark w-full max-w-[640px] border border-hair-dark bg-graphite text-band"
            >
              <div className="flex items-center justify-between gap-4 border-b border-hair-dark px-4 py-3">
                <p className="label-mono text-band-muted">{c.title}</p>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={c.closeAria}
                  className="flex size-9 items-center justify-center text-band-muted transition-colors duration-200 hover:text-band"
                >
                  <X aria-hidden className="size-4" strokeWidth={1.5} />
                </button>
              </div>

              <div className="flex items-center gap-3 border-b border-hair-dark px-4">
                <Search aria-hidden className="size-4 shrink-0 text-band-muted" strokeWidth={1.5} />
                <input
                  ref={inputRef}
                  type="text"
                  role="combobox"
                  aria-expanded="true"
                  aria-controls="palette-list"
                  aria-autocomplete="list"
                  aria-activedescendant={
                    filtered[activeIndex] ? `palette-opt-${activeIndex}` : undefined
                  }
                  aria-label={c.placeholder}
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={c.placeholder}
                  spellCheck={false}
                  autoComplete="off"
                  className="h-14 w-full bg-transparent text-base text-band placeholder:text-muted-dark focus:outline-none"
                />
              </div>

              <ul
                ref={listRef}
                id="palette-list"
                role="listbox"
                aria-label={c.title}
                className="scroll-slim max-h-[min(52vh,420px)] overflow-y-auto overscroll-contain"
              >
                {filtered.length === 0 ? (
                  <li className="px-4 py-10 text-center text-sm text-muted-dark">{c.empty}</li>
                ) : (
                  filtered.map((entry, index) => {
                    const showHeader = entry.group !== lastGroup
                    lastGroup = entry.group
                    const isActive = index === activeIndex

                    return (
                      <Fragment key={entry.id}>
                        {showHeader ? (
                          <li
                            role="presentation"
                            className="label-mono border-b border-hair-dark bg-graphite px-4 pb-2 pt-4 text-muted-dark"
                          >
                            {groupTitle(entry.group)}
                          </li>
                        ) : null}
                        <li
                          id={`palette-opt-${index}`}
                          role="option"
                          aria-selected={isActive}
                          data-index={index}
                          onMouseMove={() => setActiveIndex(index)}
                          onClick={() => void entry.run()}
                          className={cn(
                            'relative flex cursor-pointer items-center justify-between gap-4 px-4 py-3 transition-colors duration-150',
                            isActive ? 'bg-graphite-raised text-ink-dark' : 'text-muted-dark',
                          )}
                        >
                          {isActive ? (
                            <span
                              aria-hidden
                              className="absolute inset-y-0 left-0 w-[2px] bg-crimson"
                            />
                          ) : null}
                          <span
                            className={cn(
                              'leading-snug',
                              entry.group === 'cases'
                                ? 'font-display text-base tracking-[-0.015em]'
                                : 'text-sm',
                            )}
                          >
                            {entry.label}
                          </span>
                          {entry.meta ? (
                            <span className="label-mono shrink-0 text-muted-dark">{entry.meta}</span>
                          ) : null}
                        </li>
                      </Fragment>
                    )
                  })
                )}
              </ul>

              <div className="flex items-center justify-between gap-4 border-t border-hair-dark px-4 py-3">
                <p role="status" aria-live="polite" className="label-mono text-muted-dark">
                  {feedback ?? c.hint}
                </p>
                <CornerDownLeft
                  aria-hidden
                  className="hidden size-4 shrink-0 text-muted-dark sm:block"
                  strokeWidth={1.5}
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
