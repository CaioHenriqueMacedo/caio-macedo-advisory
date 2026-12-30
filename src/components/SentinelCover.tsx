'use client'

import { cn } from '@/lib/utils'

interface SentinelRow {
  stage: string
  detail?: string
  status: string
  alert?: boolean
}

/* Editorial evocation of the SentinelAI audit console — palette tokens only, no neon. */
const ROWS: SentinelRow[] = [
  { stage: 'Pre-LLM', detail: 'Injection & jailbreak', status: 'BLOCKED', alert: true },
  { stage: 'Redact', detail: 'PII & secrets', status: 'REDACTED', alert: true },
  { stage: 'Policy', detail: 'Strict · Balanced · Audit-Only', status: 'ALLOWED' },
  { stage: 'Post-LLM', detail: 'RAG grounding check', status: 'ALLOWED' },
]

const THUMB_ROWS: SentinelRow[] = [
  { stage: 'Pre-LLM', status: 'BLOCKED', alert: true },
  { stage: 'Redact', status: 'REDACTED', alert: true },
  { stage: 'Post-LLM', status: 'ALLOWED' },
]

interface SentinelBackdropProps {
  compact?: boolean
}

export function SentinelBackdrop({ compact = false }: SentinelBackdropProps) {
  const rows = compact ? THUMB_ROWS : ROWS

  return (
    <div
      aria-hidden
      className={cn('absolute inset-0 overflow-hidden bg-obsidian', compact && 'sentinel-compact')}
    >
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(245,245,243,0.065) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,245,243,0.065) 1px, transparent 1px)',
          backgroundSize: compact ? '22px 22px' : '38px 38px',
        }}
      />

      <div
        className={cn(
          'absolute inset-x-0 flex flex-col',
          compact
            ? 'bottom-[4.75rem] top-9'
            : 'bottom-[5.25rem] top-10 sm:bottom-24 sm:top-14 md:bottom-28 md:top-16',
        )}
      >
        {compact ? null : (
          <div className="hidden items-center justify-end gap-3 px-4 pb-2.5 sm:flex sm:px-5 md:px-6">
            <span className="sentinel-mono text-ink-dark/60">Audit console</span>
            <span aria-hidden className="h-3 w-px bg-hair-dark" />
            <span className="sentinel-mono text-ink-dark/40">SHA-256 ledger</span>
            <span aria-hidden className="h-px w-4 bg-hair-dark" />
            <span className="sentinel-mono text-ink-dark/40">prevHash → blockHash</span>
          </div>
        )}

        <span className="h-[2px] w-full shrink-0 bg-crimson" />

        <ul className="flex min-h-0 flex-1 flex-col">
          {rows.map((row) => (
            <li
              key={row.stage}
              className={cn(
                'flex min-h-0 flex-1 items-center justify-end gap-3 border-b border-hair-dark',
                compact ? 'px-3' : 'px-4 sm:px-5 md:px-6',
              )}
            >
              <span className="flex min-w-0 flex-col items-end text-right">
                <span className="sentinel-mono text-ink-dark/85">{row.stage}</span>
                {row.detail ? (
                  <span className="sentinel-mono hidden text-ink-dark/40 sm:block">{row.detail}</span>
                ) : null}
              </span>

              <span
                className={cn(
                  'sentinel-mono shrink-0 border px-1.5 py-0.5',
                  row.alert
                    ? 'border-crimson/55 text-crimson'
                    : 'border-hair-dark text-ink-dark/50',
                )}
              >
                {row.status}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
