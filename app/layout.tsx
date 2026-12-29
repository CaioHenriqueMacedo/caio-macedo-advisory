import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  weight: ['400', '500'],
  display: 'swap',
})

function resolveSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL)
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  return 'http://localhost:3000'
}

export const metadata: Metadata = {
  metadataBase: new URL(resolveSiteUrl()),
  title: {
    default: 'Caio Henrique da Silva Macedo — IA Aplicada, Automação de Processos & Desenvolvimento Web',
    template: '%s — Caio Henrique da Silva Macedo',
  },
  description:
    'IA aplicada, automação de processos com Google AppSheet e desenvolvimento e design web sob medida. Portfólio executivo de Caio Henrique da Silva Macedo — Lins, São Paulo.',
  keywords: [
    'Caio Henrique da Silva Macedo',
    'IA aplicada',
    'automação de processos',
    'desenvolvimento web',
    'design web',
    'IA estratégica para negócios',
    'full-stack',
    'AppSheet',
    'Lins',
    'São Paulo',
    'portfólio',
  ],
  authors: [{ name: 'Caio Henrique da Silva Macedo', url: 'https://github.com/CaioHenriqueMacedo' }],
  creator: 'Caio Henrique da Silva Macedo',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: '/',
    siteName: 'Caio Henrique da Silva Macedo',
    title: 'Caio Henrique da Silva Macedo — IA Aplicada, Automação de Processos & Desenvolvimento Web',
    description:
      'IA aplicada, automação de processos e desenvolvimento e design web sob medida. Portfólio executivo entre operação corporativa, setor público e produtos digitais.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Caio Henrique da Silva Macedo — IA Aplicada, Automação de Processos & Desenvolvimento Web',
    description:
      'IA aplicada, automação de processos e desenvolvimento e design web sob medida.',
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0A0A0B',
  colorScheme: 'dark',
}

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Caio Henrique da Silva Macedo',
  alternateName: 'Caio Henrique',
  jobTitle: 'Desenvolvedor de Software & Projetos de Dados',
  description:
    'Desenvolvedor de software e projetos de dados com experiência em automação de processos, pipelines de dados, desenvolvimento full-stack e aplicações Android.',
  url: resolveSiteUrl(),
  email: 'mailto:caiohenriquemacedo01@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Lins',
    addressRegion: 'SP',
    addressCountry: 'BR',
  },
  worksFor: { '@type': 'Organization', name: 'Triunfo Transbrasiliana' },
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'Fatec Lins - Prof. Antonio Seabra' },
    { '@type': 'CollegeOrUniversity', name: 'UNINTER' },
  ],
  sameAs: [
    'https://www.linkedin.com/in/caio-henrique-0a91b0291?trk=contact-info',
    'https://github.com/CaioHenriqueMacedo',
  ],
  knowsAbout: [
    'Automação de processos',
    'Google AppSheet',
    'Arquitetura lakehouse',
    'Ciência de dados',
    'Inteligência artificial',
    'Desenvolvimento full-stack',
    'Java',
    'Python',
    'SQL',
    'Power BI',
    'Supabase',
  ],
  knowsLanguage: [
    { '@type': 'Language', name: 'Português', alternateName: 'pt-BR' },
    { '@type': 'Language', name: 'Inglês', alternateName: 'en' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} bg-obsidian`}
    >
      <body className="bg-obsidian font-sans text-ink-dark antialiased">
        {children}
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
