'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight, Search } from 'lucide-react'
import { useEffect, useState } from 'react'
import { copy } from '@/src/data/copy'
import { cn } from '@/lib/utils'
import { useLocale } from './LocaleProvider'
import { SPRING_LAYOUT } from './MotionPrimitives'

type Band = 'dark' | 'light'

export function Header({ onOpenPalette }: { onOpenPalette: () => void }) {
  const { locale, setLocale } = useLocale()
  const c = copy[locale].header
  const [band, setBand] = useState<Band>('dark')
  const [active, setActive] = useState('inicio')
  const [scrolled, setScrolled] = useState(false)
  const [shortcut, setShortcut] = useState('⌘K')

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('main [data-band], footer[data-band]'),
    )
    let toneObserver: IntersectionObserver | null = null
    let activeObserver: IntersectionObserver | null = null

    const makeObserver = (lineY: number, onHit: (section: HTMLElement) => void) => {
      const bottomOffset = Math.max(window.innerHeight - lineY - 1, 0)
      return new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) onHit(entry.target as HTMLElement)
          }
        },
        { rootMargin: `-${lineY}px 0px -${bottomOffset}px 0px`, threshold: 0 },
      )
    }

    const attach = () => {
      toneObserver?.disconnect()
      activeObserver?.disconnect()
      // Tone follows the band sitting behind the top of the viewport, so the
      // header never flips colour while the previous band is still under it.
      toneObserver = makeObserver(1, (section) =>
        setBand(section.dataset.band === 'light' ? 'light' : 'dark'),
      )
      // Active link follows the section sitting just below the header hairline.
      activeObserver = makeObserver(64, (section) => setActive(section.id || ''))
      sections.forEach((section) => {
        toneObserver?.observe(section)
        activeObserver?.observe(section)
      })
    }

    attach()
    window.addEventListener('resize', attach)
    return () => {
      toneObserver?.disconnect()
      activeObserver?.disconnect()
      window.removeEventListener('resize', attach)
    }
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const platform = navigator.platform || navigator.userAgent
    setShortcut(/Mac|iPhone|iPad|iPod/i.test(platform) ? '⌘K' : 'Ctrl K')
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-500',
        band === 'light' ? 'tone-light' : 'tone-dark',
        // Once the page scrolls, the header takes the colour of the band it
        // sits on so page content never collides with the wordmark and nav.
        scrolled && 'bg-band',
      )}
    >
      <div
        className={cn(
          'border-b transition-colors duration-500',
          scrolled ? 'border-band' : 'border-transparent',
        )}
      >
        <div className="flex h-16 items-center justify-between gap-4 px-5 md:px-10 lg:px-14">
          <a
            href="#inicio"
            aria-label={`${c.wordmark} — ${c.tagline}`}
            className="flex shrink-0 items-center gap-2.5"
          >
            <span className="font-display text-[0.98rem] font-semibold uppercase tracking-[-0.03em] text-band">
              {c.wordmark}
            </span>
            <span aria-hidden className="size-1.5 bg-crimson" />
          </a>

          <nav aria-label={c.navLabel} className="hidden items-center gap-4 xl:flex 2xl:gap-7">
            {c.nav.map((item) => {
              const isActive = active === item.id
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={cn(
                    'label-mono relative whitespace-nowrap transition-colors duration-300',
                    isActive ? 'text-band' : 'text-band-muted hover:text-band',
                  )}
                >
                  <span className="tabular-nums">({item.index})</span> <span>{item.label}</span>
                  {isActive ? (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute inset-x-0 -bottom-2 h-[2px] bg-crimson"
                      transition={SPRING_LAYOUT}
                      aria-hidden
                    />
                  ) : null}
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-1 md:gap-3">
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label={c.openIndexAria}
              className="label-mono inline-flex h-10 items-center gap-2 px-2 text-band-muted transition-colors duration-300 hover:text-band"
            >
              <Search aria-hidden className="size-4" strokeWidth={1.5} />
              <span className="hidden whitespace-nowrap sm:inline">{c.indexLabel}</span>
              <kbd
                suppressHydrationWarning
                className="hidden whitespace-nowrap rounded-[2px] border border-band px-1.5 py-0.5 font-mono text-[10px] text-band-muted 2xl:inline"
              >
                {shortcut}
              </kbd>
            </button>

            <div
              role="group"
              aria-label={c.languageLabel}
              className="label-mono flex items-center gap-1"
            >
              {(['pt', 'en'] as const).map((code) => {
                const isActive = locale === code
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLocale(code)}
                    aria-pressed={isActive}
                    aria-label={code === 'pt' ? 'Português' : 'English'}
                    className={cn(
                      'relative h-10 px-2 transition-colors duration-300',
                      isActive ? 'text-band' : 'text-band-muted hover:text-band',
                    )}
                  >
                    {code === 'pt' ? c.langPT : c.langEN}
                    {isActive ? (
                      <motion.span
                        layoutId="lang-indicator"
                        className="absolute inset-x-2 bottom-2 h-[2px] bg-crimson"
                        transition={SPRING_LAYOUT}
                        aria-hidden
                      />
                    ) : null}
                  </button>
                )
              })}
            </div>

            <a href="#contato" aria-label={c.cta} className="btn btn-solid btn-header ml-1">
              <span className="hidden sm:inline">{c.cta}</span>
              <ArrowUpRight
                aria-hidden
                className="size-4 sm:size-3.5"
                strokeWidth={1.5}
              />
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
