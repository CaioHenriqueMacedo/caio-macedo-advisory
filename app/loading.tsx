export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="band-dark relative flex min-h-dvh flex-col justify-between overflow-hidden px-5 py-6 md:px-10 md:py-8 lg:px-14"
    >
      <div className="grain" aria-hidden />

      <div className="label-mono relative z-10 flex items-center justify-between text-muted-dark">
        <span className="font-display text-sm font-semibold uppercase tracking-[-0.03em] text-ink-dark">
          Caio Henrique
        </span>
        <span>Portfólio executivo</span>
      </div>

      <div className="relative z-10">
        <p className="label-mono text-muted-dark">Carregando portfólio</p>
        <p className="display-hero mt-5 text-ink-dark">··—</p>
        <div className="mt-6 h-[2px] w-full overflow-hidden bg-hair-dark">
          <div className="h-full w-1/3 animate-pulse bg-crimson" />
        </div>
      </div>

      <div className="label-mono relative z-10 flex items-center justify-between gap-6 text-muted-dark">
        <span>Caio Henrique da Silva Macedo</span>
        <span className="hidden md:inline">Next.js · Tailwind CSS · Framer Motion</span>
      </div>
    </div>
  )
}
