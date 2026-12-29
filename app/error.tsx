'use client'

import { useEffect } from 'react'
import { PROFILE } from '@/src/data/portfolio'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('[portfolio] render error:', error)
  }, [error])

  return (
    <main className="band-dark relative flex min-h-dvh flex-col items-start justify-center gap-6 overflow-hidden px-5 md:px-10 lg:px-14">
      <div className="grain" aria-hidden />

      <p className="label-mono relative z-10 text-band-muted">(ERRO) — Portfólio</p>
      <h1 className="display-section relative z-10 max-w-[14ch] text-band">
        O carregamento foi interrompido.
      </h1>
      <p className="relative z-10 max-w-[52ch] text-base leading-relaxed text-band-muted">
        Não foi possível renderizar esta página agora. Tente novamente — se o problema persistir,
        escreva para o e-mail abaixo.
      </p>

      <div className="relative z-10 mt-2 flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={reset} className="btn btn-solid">
          Tentar novamente
        </button>
        <a href={`mailto:${PROFILE.email}`} className="btn btn-hairline">
          {PROFILE.email}
        </a>
      </div>
    </main>
  )
}
