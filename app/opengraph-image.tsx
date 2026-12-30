import { ImageResponse } from 'next/og'

export const alt =
  'Caio Henrique da Silva Macedo — IA Aplicada, Automação de Processos, IA Preditiva & IA Estratégica'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const HAIRLINE = 'rgba(245, 245, 243, 0.14)'

async function loadGoogleFont(queryFamily: string, weight: number) {
  try {
    const cssResponse = await fetch(
      `https://fonts.googleapis.com/css2?family=${queryFamily}:wght@${weight}`,
      {
        headers: {
          // Legacy UA makes Google Fonts answer with TTF sources Satori can read.
          'User-Agent':
            'Mozilla/5.0 (Windows NT 5.1) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/2.0 Safari/536.33',
        },
      },
    )
    if (!cssResponse.ok) return null
    const css = await cssResponse.text()
    const source = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1]
    if (!source) return null
    const fontResponse = await fetch(source)
    if (!fontResponse.ok) return null
    return await fontResponse.arrayBuffer()
  } catch {
    return null
  }
}

export default async function OpengraphImage() {
  const [display, mono] = await Promise.all([
    loadGoogleFont('Space+Grotesk', 700),
    loadGoogleFont('JetBrains+Mono', 500),
  ])

  const fonts = [
    ...(display
      ? [{ name: 'Space Grotesk', data: display, weight: 700 as const, style: 'normal' as const }]
      : []),
    ...(mono
      ? [{ name: 'JetBrains Mono', data: mono, weight: 500 as const, style: 'normal' as const }]
      : []),
  ]

  const displayFamily = display ? 'Space Grotesk' : 'sans-serif'
  const monoFamily = mono ? 'JetBrains Mono' : 'monospace'

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0A0A0B',
          color: '#F5F5F3',
          padding: '56px 64px 52px 64px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingBottom: '22px',
            borderBottom: `1px solid ${HAIRLINE}`,
            fontFamily: monoFamily,
            fontSize: '19px',
            letterSpacing: '3px',
            color: '#9A9AA2',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ width: '12px', height: '12px', backgroundColor: '#D9231A', marginRight: '14px' }} />
            <span>PORTFÓLIO · 2026</span>
          </div>
          <span>LINS, SÃO PAULO — BR</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end' }}>
            <span
              style={{
                fontFamily: displayFamily,
                fontSize: '126px',
                fontWeight: 700,
                letterSpacing: '-5px',
                lineHeight: 0.9,
              }}
            >
              CAIO HENRIQUE
            </span>
            <div
              style={{
                width: '26px',
                height: '26px',
                backgroundColor: '#D9231A',
                marginLeft: '18px',
                marginBottom: '10px',
              }}
            />
          </div>

          <span
            style={{
              marginTop: '30px',
              fontFamily: monoFamily,
              fontSize: '18px',
              letterSpacing: '2.5px',
              color: '#9A9AA2',
            }}
          >
            IA APLICADA · AUTOMAÇÃO DE PROCESSOS · IA PREDITIVA · IA ESTRATÉGICA
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            paddingTop: '22px',
            borderTop: `1px solid ${HAIRLINE}`,
            fontFamily: monoFamily,
            fontSize: '17px',
            letterSpacing: '2px',
            color: '#9A9AA2',
          }}
        >
          <span>CAIO HENRIQUE DA SILVA MACEDO</span>
          <span>CAIOHENRIQUEMACEDO01@GMAIL.COM</span>
        </div>
      </div>
    ),
    { ...size, fonts: fonts.length > 0 ? fonts : undefined },
  )
}
