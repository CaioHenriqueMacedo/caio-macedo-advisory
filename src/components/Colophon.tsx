'use client'

import { ArrowUp } from 'lucide-react'
import { copy } from '@/src/data/copy'
import { PROFILE } from '@/src/data/portfolio'
import { Clock } from './Clock'
import { useLocale } from './LocaleProvider'

export function Colophon() {
  const { locale } = useLocale()
  const c = copy[locale].colophon
  const nav = copy[locale].header.nav

  const scrollTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <footer data-band="dark" className="band-dark relative">
      <div className="grain" aria-hidden />

      <div className="relative z-10 px-5 pb-10 pt-20 md:px-10 md:pt-28 lg:px-14">
        <div className="flex flex-col gap-6 border-b border-band pb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="overflow-visible font-display text-[clamp(2.2rem,6.4vw,5.4rem)] font-semibold uppercase leading-[1.12] tracking-[-0.045em] text-band">
              {copy[locale].header.wordmark}
              <span
                aria-hidden
                className="ml-[0.16em] inline-block size-[0.14em] bg-crimson align-baseline"
              />
            </p>
            <p className="label-mono mt-4 max-w-[60ch] leading-relaxed text-band-muted">
              {PROFILE.role[locale]}
            </p>
          </div>
          <p className="label-mono max-w-[26ch] text-band-muted md:text-right">{c.note}</p>
        </div>

        <div className="grid grid-cols-12 gap-x-6 gap-y-10 py-12">
          <nav aria-label={c.navTitle} className="col-span-6 md:col-span-3">
            <p className="label-mono text-band-muted">{c.navTitle}</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-sm text-band transition-colors duration-300 hover:text-rust"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-6 md:col-span-3">
            <p className="label-mono text-band-muted">{c.socialTitle}</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              <li>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-band transition-colors duration-300 hover:text-rust"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-band transition-colors duration-300 hover:text-rust"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="break-all text-sm text-band transition-colors duration-300 hover:text-rust"
                >
                  {PROFILE.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-6 md:col-span-3">
            <p className="label-mono text-band-muted">{c.baseTitle}</p>
            <p className="mt-4 text-sm leading-relaxed text-band">{c.local}</p>
            <p className="label-mono mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-band-muted">
              {c.tz} · <Clock className="text-band" />
            </p>
          </div>

          <div className="col-span-6 md:col-span-3">
            <p className="label-mono text-band-muted">{c.statusTitle}</p>
            <p className="mt-4 flex items-start gap-2 text-sm leading-snug text-band">
              <span aria-hidden className="mt-1.5 size-2 shrink-0 bg-rust" />
              {c.status}
            </p>
          </div>
        </div>

        <div className="label-mono flex flex-col gap-4 border-t border-band pt-6 text-band-muted md:flex-row md:items-center md:justify-between">
          <p>{c.rights}</p>
          <p className="hidden lg:block">{c.built}</p>
          <button
            type="button"
            onClick={scrollTop}
            aria-label={c.topAria}
            className="group inline-flex items-center gap-2 self-start text-band transition-colors duration-300 md:self-auto"
          >
            {c.top}
            <ArrowUp
              aria-hidden
              className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5"
              strokeWidth={1.5}
            />
          </button>
        </div>
      </div>
    </footer>
  )
}
