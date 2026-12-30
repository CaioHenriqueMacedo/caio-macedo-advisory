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
    default:
      'Caio Henrique da Silva Macedo — IA Aplicada, Automação de Processos, IA Preditiva & IA Estratégica',
    template: '%s — Caio Henrique da Silva Macedo',
  },
  description:
    'Portfólio executivo de Caio Henrique da Silva Macedo — IA aplicada, IA preditiva, automação de processos e arquitetura web para negócios. Lins, São Paulo.',
  keywords: [
    'Caio Henrique da Silva Macedo',
    'IA aplicada',
    'IA preditiva',
    'IA estratégica para negócios',
    'automação de processos',
    'gestão de riscos',
    'arquitetura web',
    'desenvolvimento web',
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
    title:
      'Caio Henrique da Silva Macedo — IA Aplicada, Automação de Processos, IA Preditiva & IA Estratégica',
    description:
      'IA aplicada, IA preditiva, automação de processos e arquitetura web sob medida. Portfólio executivo entre operação corporativa, setor público e produtos digitais.',
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'Caio Henrique da Silva Macedo — IA Aplicada, Automação de Processos, IA Preditiva & IA Estratégica',
    description:
      'IA aplicada, IA preditiva, automação de processos e arquitetura web sob medida.',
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
  jobTitle:
    'Especialista em IA Aplicada, Automação de Processos, IA Preditiva e IA Estratégica para Negócios',
  description:
    'Especialista em IA aplicada, automação de processos, IA preditiva e IA estratégica para negócios, com experiência em governança de dados, arquitetura web e desenvolvimento full-stack.',
  url: resolveSiteUrl(),
  email: 'mailto:caiohenriquemacedo01@gmail.com',
  telephone: '+55 14 99863-7630',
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
    { '@type': 'EducationalOrganization', name: 'ETL de Lins' },
  ],
  sameAs: [
    'https://www.linkedin.com/in/caio-henrique-0a91b0291?trk=contact-info',
    'https://github.com/CaioHenriqueMacedo',
  ],
  knowsAbout: [
    'IA aplicada',
    'IA preditiva',
    'IA estratégica para negócios',
    'Automação de processos',
    'Gestão de riscos',
    'Governança de dados',
    'Arquitetura web',
    'Google AppSheet',
    'Ciência de dados',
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
