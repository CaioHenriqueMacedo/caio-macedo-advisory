const GRID_X = Array.from({ length: 19 }, (_, i) => (i + 1) * 40)
const GRID_Y = Array.from({ length: 10 }, (_, i) => (i + 1) * 40)
const TICKS = Array.from({ length: 37 }, (_, i) => 40 + i * 20)

interface CaseWireframeProps {
  index: string
  title: string
  slug: string
  label: string
  note: string
}

export function CaseWireframe({ index, title, slug, label, note }: CaseWireframeProps) {
  const upperTitle = title.toUpperCase()

  return (
    <svg
      viewBox="0 0 800 450"
      role="img"
      aria-label={`${label} — ${title}`}
      className="block h-full w-full"
      preserveAspectRatio="xMidYMid slice"
    >
      <title>{note}</title>
      <rect width="800" height="450" fill="var(--ds-surface-light)" />

      <g stroke="var(--ds-border-light)" strokeWidth="1">
        {GRID_X.map((x) => (
          <line key={`gx-${x}`} x1={x} y1="0" x2={x} y2="450" />
        ))}
        {GRID_Y.map((y) => (
          <line key={`gy-${y}`} x1="0" y1={y} x2="800" y2={y} />
        ))}
      </g>

      {/* registration marks */}
      <g stroke="var(--ds-ink-light)" strokeWidth="1.5" fill="none">
        <path d="M 20 36 V 20 H 36" />
        <path d="M 764 20 H 780 V 36" />
        <path d="M 20 414 V 430 H 36" />
        <path d="M 780 414 V 430 H 764" />
      </g>

      {/* top meta */}
      <rect x="48" y="38" width="7" height="7" fill="var(--ds-crimson)" />
      <text
        x="64"
        y="46"
        fontSize="11"
        letterSpacing="0.14em"
        fill="var(--ds-ink-light)"
        style={{ fontFamily: 'var(--font-mono)' }}
      >
        {`[ ${index} / 06 ]`}
      </text>
      <text
        x="752"
        y="46"
        textAnchor="end"
        fontSize="11"
        letterSpacing="0.14em"
        fill="var(--ds-muted-light)"
        style={{ fontFamily: 'var(--font-mono)' }}
      >
        {label.toUpperCase()}
      </text>

      {/* frame */}
      <rect x="112" y="84" width="576" height="288" fill="none" stroke="var(--ds-ink-light)" strokeOpacity="0.28" strokeWidth="1" />
      <g fill="var(--ds-ink-light)">
        <rect x="109" y="81" width="6" height="6" />
        <rect x="685" y="81" width="6" height="6" />
        <rect x="109" y="369" width="6" height="6" />
        <rect x="685" y="369" width="6" height="6" />
      </g>

      {/* monumental index */}
      <text
        x="400"
        y="326"
        textAnchor="middle"
        fontSize="250"
        fontWeight="600"
        letterSpacing="-0.05em"
        fill="none"
        stroke="var(--ds-ink-light)"
        strokeOpacity="0.5"
        strokeWidth="1"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {index}
      </text>

      {/* measurement axis */}
      <g stroke="var(--ds-ink-light)" strokeOpacity="0.45" strokeWidth="1">
        <line x1="112" y1="228" x2="188" y2="228" />
        <line x1="612" y1="228" x2="688" y2="228" />
        <line x1="112" y1="222" x2="112" y2="234" />
        <line x1="688" y1="222" x2="688" y2="234" />
        <line x1="400" y1="84" x2="400" y2="112" />
      </g>
      <circle cx="400" cy="228" r="3" fill="var(--ds-rust)" />

      {/* ruler */}
      <g stroke="var(--ds-ink-light)" strokeOpacity="0.4" strokeWidth="1">
        <line x1="40" y1="402" x2="760" y2="402" />
        {TICKS.map((x, i) => (
          <line key={x} x1={x} y1="402" x2={x} y2={i % 5 === 0 ? 392 : 397} />
        ))}
      </g>

      {/* footer */}
      <text
        x="40"
        y="428"
        fontSize="17"
        fontWeight="600"
        letterSpacing="-0.02em"
        fill="var(--ds-ink-light)"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {upperTitle}
      </text>
      <text
        x="760"
        y="428"
        textAnchor="end"
        fontSize="10"
        letterSpacing="0.14em"
        fill="var(--ds-muted-light)"
        style={{ fontFamily: 'var(--font-mono)' }}
      >
        {slug.toUpperCase()}
      </text>
    </svg>
  )
}
