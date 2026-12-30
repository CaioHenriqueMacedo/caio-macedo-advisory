'use client'

import { BookOpen, Route, Smartphone, Users } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import {
  categoryLabels,
  type CoverGlyph,
  type CoverMark,
  type PortfolioCase,
} from '@/src/data/portfolio'
import type { Locale } from '@/src/lib/i18n'
import { cn } from '@/lib/utils'
import { SentinelBackdrop } from './SentinelCover'

/* Technology marks (Simple Icons paths) for cases built on a recognisable platform. */
const BRAND_MARKS: Record<CoverMark, string> = {
  databricks:
    'M.95 14.184L12 20.403l9.919-5.55v2.21L12 22.662l-10.484-5.96-.565.308v.77L12 24l11.05-6.218v-4.317l-.515-.309L12 19.118l-9.867-5.653v-2.21L12 16.805l11.05-6.218V6.32l-.515-.308L12 11.974 2.647 6.681 12 1.388l7.76 4.368.668-.411v-.566L12 0 .95 6.27v.72L12 13.207l9.919-5.55v2.26L12 15.52 1.516 9.56l-.565.308Z',
  linktree:
    'm13.73635 5.85251 4.00467-4.11665 2.3248 2.3808-4.20064 4.00466h5.9085v3.30473h-5.9365l4.22865 4.10766-2.3248 2.3338L12.0005 12.099l-5.74052 5.76852-2.3248-2.3248 4.22864-4.10766h-5.9375V8.12132h5.9085L3.93417 4.11666l2.3248-2.3808 4.00468 4.11665V0h3.4727zm-3.4727 10.30614h3.4727V24h-3.4727z',
  openai:
    'M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z',
}

const GLYPHS: Record<CoverGlyph, typeof Route> = {
  route: Route,
  book: BookOpen,
  phone: Smartphone,
  people: Users,
}

interface CaseCoverProps {
  item: PortfolioCase
  locale: Locale
  variant?: 'full' | 'thumb'
  className?: string
}

export function CaseCover({ item, locale, variant = 'full', className }: CaseCoverProps) {
  const [failed, setFailed] = useState(false)
  const thumb = variant === 'thumb'
  const { cover } = item
  const wordmark = cover.wordmark[locale]
  const longWordmark = wordmark.length > 12
  const markPath = cover.mark ? BRAND_MARKS[cover.mark] : null
  const Glyph = cover.glyph ? GLYPHS[cover.glyph] : null
  const isSentinel = cover.preview === 'sentinel'
  const coverImage = cover.image

  return (
    <div
      className={cn(
        'relative isolate h-full w-full overflow-hidden bg-obsidian text-ink-dark',
        className,
      )}
    >
      {isSentinel ? (
        <SentinelBackdrop compact={thumb} />
      ) : failed || !coverImage ? (
        <CoverPlate wordmark={wordmark} compact={thumb} />
      ) : (
        <Image
          src={coverImage}
          alt=""
          aria-hidden
          fill
          sizes={thumb ? '320px' : '(max-width: 768px) 100vw, 900px'}
          className="object-cover [filter:grayscale(1)_contrast(1.06)_brightness(0.9)]"
          onError={() => setFailed(true)}
        />
      )}

      <div
        aria-hidden
        className={cn(
          'absolute inset-0 bg-gradient-to-r',
          isSentinel
            ? 'from-obsidian via-obsidian/70 to-obsidian/5'
            : 'from-obsidian via-obsidian/80 to-obsidian/15',
        )}
      />
      <div
        aria-hidden
        className={cn(
          'absolute inset-0 bg-gradient-to-t',
          isSentinel
            ? 'from-obsidian via-obsidian/20 to-obsidian/35'
            : 'from-obsidian via-obsidian/10 to-obsidian/50',
        )}
      />
      <span aria-hidden className="absolute left-0 top-0 h-1/3 w-[2px] bg-crimson" />

      <div
        className={cn(
          'relative z-10 flex h-full flex-col justify-between',
          thumb ? 'p-4' : 'p-5 md:p-8',
        )}
      >
        <div className="flex items-start justify-between gap-3">
          <span
            className={cn(
              'label-mono flex items-center gap-2 text-ink-dark/75',
              thumb && 'text-[0.58rem]',
            )}
          >
            <span aria-hidden className="size-1.5 shrink-0 bg-crimson" />
            {categoryLabels[item.category][locale]}
          </span>
          <span className={cn('label-mono text-ink-dark/55', thumb && 'text-[0.58rem]')}>
            {item.period[locale]}
          </span>
        </div>

        <div>
          <div className="flex items-center gap-3">
            {markPath ? (
              <svg
                viewBox="0 0 24 24"
                aria-hidden
                className={cn('shrink-0 fill-current', thumb ? 'size-6' : 'size-9 md:size-12')}
              >
                <path d={markPath} />
              </svg>
            ) : Glyph && cover.glyph === 'people' ? (
              <span className="flex shrink-0 items-center gap-3">
                <span
                  aria-hidden
                  className={cn('block w-[2px] shrink-0 bg-crimson', thumb ? 'h-6' : 'h-8 md:h-10')}
                />
                <Glyph
                  aria-hidden
                  className={cn('shrink-0 text-ink-dark', thumb ? 'size-4' : 'size-5 md:size-6')}
                  strokeWidth={1.5}
                />
              </span>
            ) : Glyph ? (
              <span
                className={cn(
                  'flex shrink-0 items-center justify-center border border-ink-dark/25 text-ink-dark',
                  thumb ? 'size-8' : 'size-10 md:size-12',
                )}
              >
                <Glyph
                  aria-hidden
                  className={thumb ? 'size-4' : 'size-5 md:size-6'}
                  strokeWidth={1.5}
                />
              </span>
            ) : null}
            <span
              className={cn(
                'text-balance font-display font-semibold leading-[1.12] tracking-[-0.045em] text-ink-dark',
                thumb
                  ? longWordmark
                    ? 'text-[1.05rem]'
                    : 'text-[1.7rem]'
                  : longWordmark
                    ? 'max-w-[11ch] text-[1.55rem] md:text-[2.25rem]'
                    : 'text-[2.5rem] md:text-[3.5rem]',
              )}
            >
              {wordmark}
            </span>
          </div>

          <p
            className={cn(
              'mt-3 text-pretty font-display font-semibold uppercase leading-[1.16] tracking-[-0.035em] text-ink-dark',
              thumb ? 'text-sm' : 'text-lg md:text-2xl',
            )}
          >
            {item.title[locale]}
          </p>
          {thumb ? null : (
            <p className="label-mono mt-2 text-ink-dark/60">{cover.line[locale]}</p>
          )}
        </div>
      </div>
    </div>
  )
}

/* Elegant plate shown while a production image has not replaced the slot yet. */
function CoverPlate({ wordmark, compact }: { wordmark: string; compact: boolean }) {
  return (
    <div aria-hidden className="absolute inset-0 bg-obsidian">
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(245,245,243,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,245,243,0.07) 1px, transparent 1px)',
          backgroundSize: compact ? '28px 28px' : '44px 44px',
        }}
      />
      <span
        className={cn(
          'absolute -bottom-[0.1em] right-2 select-none font-display font-semibold uppercase leading-none tracking-[-0.06em] text-transparent',
          compact ? 'text-[4.5rem]' : 'text-[7.5rem] md:text-[12rem]',
        )}
        style={{ WebkitTextStroke: '1px rgba(245,245,243,0.16)' }}
      >
        {wordmark}
      </span>
      <span
        className={cn(
          'absolute right-4 top-4 border border-crimson/50',
          compact ? 'size-9' : 'size-14 md:size-20',
        )}
      />
    </div>
  )
}
