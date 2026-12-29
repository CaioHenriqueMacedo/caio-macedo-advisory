'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { copy } from '@/src/data/copy'
import { PROFILE, cases } from '@/src/data/portfolio'
import { copyText, downloadTextFile } from '@/src/lib/export'
import { buildExecutiveSummary, summaryFilename } from '@/src/lib/summary'
import { Colophon } from './Colophon'
import { CommandPalette } from './CommandPalette'
import { Contact } from './Contact'
import { Dossier } from './Dossier'
import { Header } from './Header'
import { Hero } from './Hero'
import { IntroScan } from './IntroScan'
import { LocaleProvider, useLocale } from './LocaleProvider'
import {
  EASE_PRIMARY,
  MotionRoot,
  ScrollProgress,
  StudioCursor,
} from './MotionPrimitives'
import { Preloader } from './Preloader'
import { Principles } from './Principles'
import { StackMatrix } from './StackMatrix'
import { WorkIndex } from './WorkIndex'

const PRELOAD_KEY = 'ch:preloader:v2'

const isValidSlug = (slug: string | null): slug is string =>
  Boolean(slug) && cases.some((item) => item.slug === slug)

function PortfolioExperience() {
  const { locale, toggle } = useLocale()
  const [phase, setPhase] = useState<'boot' | 'intro' | 'ready'>('boot')
  const [activeSlug, setActiveSlug] = useState<string | null>(null)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const triggerRef = useRef<HTMLElement | null>(null)
  const openedByPushRef = useRef(false)

  useEffect(() => {
    let seen = false
    try {
      seen = window.sessionStorage.getItem(PRELOAD_KEY) === '1'
    } catch {
      // storage unavailable — treat as first visit
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setPhase(seen || reduced ? 'ready' : 'intro')

    const slug = new URLSearchParams(window.location.search).get('case')
    if (isValidSlug(slug)) setActiveSlug(slug)
  }, [])

  useEffect(() => {
    const onPopState = () => {
      const slug = new URLSearchParams(window.location.search).get('case')
      openedByPushRef.current = false
      if (isValidSlug(slug)) {
        setActiveSlug(slug)
      } else {
        setActiveSlug(null)
        const trigger = triggerRef.current
        if (trigger && document.contains(trigger)) trigger.focus({ preventScroll: true })
      }
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const handlePreloaderDone = useCallback(() => {
    try {
      window.sessionStorage.setItem(PRELOAD_KEY, '1')
    } catch {
      // storage unavailable — session only
    }
    setPhase('ready')
  }, [])

  const openCase = useCallback((slug: string, trigger: HTMLElement | null) => {
    triggerRef.current =
      trigger ??
      (document.activeElement instanceof HTMLElement ? document.activeElement : null)
    const url = new URL(window.location.href)
    url.searchParams.delete('case')
    url.searchParams.set('case', slug)
    window.history.pushState({ case: slug }, '', url)
    openedByPushRef.current = true
    setActiveSlug(slug)
  }, [])

  const closeCase = useCallback(() => {
    const trigger = triggerRef.current
    if (openedByPushRef.current) {
      openedByPushRef.current = false
      window.history.back()
    } else {
      const url = new URL(window.location.href)
      url.searchParams.delete('case')
      window.history.replaceState(null, '', url)
      setActiveSlug(null)
    }
    window.requestAnimationFrame(() => {
      if (trigger && document.contains(trigger)) trigger.focus({ preventScroll: true })
    })
  }, [])

  const navigateCase = useCallback(
    (direction: 1 | -1) => {
      if (!activeSlug) return
      const index = cases.findIndex((item) => item.slug === activeSlug)
      if (index < 0) return
      const next = cases[(index + direction + cases.length) % cases.length]
      const url = new URL(window.location.href)
      url.searchParams.set('case', next.slug)
      window.history.replaceState({ case: next.slug }, '', url)
      setActiveSlug(next.slug)
    },
    [activeSlug],
  )

  const downloadSummary = useCallback(() => {
    downloadTextFile(summaryFilename(locale), buildExecutiveSummary(locale))
  }, [locale])

  const copyEmail = useCallback(() => copyText(PROFILE.email), [])

  const closePalette = useCallback(() => setPaletteOpen(false), [])
  const openPalette = useCallback(() => setPaletteOpen(true), [])

  const openCaseFromPalette = useCallback(
    (slug: string) => {
      setPaletteOpen(false)
      openCase(slug, null)
    },
    [openCase],
  )

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen((previous) => !previous)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    const locked = phase !== 'ready' || activeSlug !== null || paletteOpen
    if (!locked) return
    const { body, documentElement } = document
    const scrollbar = window.innerWidth - documentElement.clientWidth
    const previousOverflow = body.style.overflow
    const previousPadding = body.style.paddingRight
    body.style.overflow = 'hidden'
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`
    return () => {
      body.style.overflow = previousOverflow
      body.style.paddingRight = previousPadding
    }
  }, [phase, activeSlug, paletteOpen])

  const activeCase = activeSlug ? cases.find((item) => item.slug === activeSlug) ?? null : null
  const c = copy[locale]

  return (
    <>
      <a
        href="#conteudo"
        className="label-mono sr-only rounded-[2px] bg-crimson px-4 py-3 text-ink-dark focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[130]"
      >
        {c.a11y.skip}
      </a>

      <ScrollProgress />
      <Header onOpenPalette={openPalette} />

      <div className="overflow-x-clip" style={{ visibility: phase === 'boot' ? 'hidden' : 'visible' }}>
        <motion.div
          initial={false}
          animate={{ scale: phase === 'ready' ? 1 : 1.05 }}
          transition={{ duration: 1.15, ease: EASE_PRIMARY }}
          className="origin-top will-change-transform"
        >
          <main id="conteudo" aria-label={c.a11y.main}>
            <Hero started={phase === 'ready'} onDownloadSummary={downloadSummary} />
            <IntroScan />
            <Principles />
            <WorkIndex onOpenCase={openCase} />
            <StackMatrix />
            <Contact />
          </main>
          <Colophon />
        </motion.div>
      </div>

      <AnimatePresence>
        {activeCase ? (
          <Dossier key="dossier" item={activeCase} onClose={closeCase} onNavigate={navigateCase} />
        ) : null}
      </AnimatePresence>

      <CommandPalette
        open={paletteOpen}
        onClose={closePalette}
        onOpenCase={openCaseFromPalette}
        onDownloadSummary={downloadSummary}
        onToggleLocale={toggle}
        onCopyEmail={copyEmail}
      />

      <AnimatePresence>
        {phase === 'intro' ? <Preloader key="preloader" onDone={handlePreloaderDone} /> : null}
      </AnimatePresence>

      <StudioCursor />
    </>
  )
}

export default function PortfolioShell() {
  return (
    <LocaleProvider>
      <MotionRoot>
        <PortfolioExperience />
      </MotionRoot>
    </LocaleProvider>
  )
}
