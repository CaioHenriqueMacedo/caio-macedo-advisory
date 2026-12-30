import { copy } from '@/src/data/copy'
import {
  PROFILE,
  cases,
  categoryLabels,
  certificates,
  education,
  stackGroups,
} from '@/src/data/portfolio'
import type { Locale } from '@/src/lib/i18n'
import { tx } from '@/src/lib/i18n'

const RULE = '='.repeat(64)
const SUB = '-'.repeat(64)

export function summaryFilename(locale: Locale) {
  return locale === 'pt' ? 'caio-henrique-resumo-executivo.txt' : 'caio-henrique-executive-summary.txt'
}

export function buildExecutiveSummary(locale: Locale): string {
  const c = copy[locale]
  const isPt = locale === 'pt'
  const lines: string[] = []

  lines.push('CAIO HENRIQUE DA SILVA MACEDO')
  lines.push(PROFILE.role[locale])
  lines.push(
    isPt
      ? 'IA aplicada · Automação de processos · Inteligência preditiva'
      : 'Applied AI · Process automation · Predictive intelligence',
  )
  lines.push(isPt ? 'Lins, São Paulo — Brasil · Remoto, híbrido e projetos corporativos' : 'Lins, São Paulo — Brazil · Remote, hybrid and corporate projects')
  lines.push(`E-mail: ${PROFILE.email}`)
  lines.push(`Telefone: ${PROFILE.phone}`)
  lines.push(`LinkedIn: ${PROFILE.linkedin}`)
  lines.push(`GitHub: ${PROFILE.github}`)
  lines.push('')
  lines.push(RULE)
  lines.push(isPt ? 'RESUMO EXECUTIVO' : 'EXECUTIVE SUMMARY')
  lines.push(RULE)
  lines.push('')

  lines.push(isPt ? 'FILOSOFIA & IA ESTRATÉGICA' : 'PHILOSOPHY & STRATEGIC AI')
  lines.push(SUB)
  lines.push(c.strategic.lead)
  lines.push('')
  c.strategic.pillars.forEach((pillar) => {
    lines.push(`- ${pillar.title}`)
    lines.push(`    ${pillar.body}`)
    lines.push('')
  })

  lines.push(isPt ? 'SOLUÇÕES & SERVIÇOS' : 'SOLUTIONS & SERVICES')
  lines.push(SUB)
  c.services.items.forEach((item) => {
    lines.push(`- ${item.title} — ${item.tag}`)
    lines.push(`    ${item.body}`)
    lines.push('')
  })

  lines.push(isPt ? 'CASOS VERIFICADOS' : 'VERIFIED CASES')
  lines.push(SUB)
  cases.forEach((item) => {
    const classification = item.nda ? c.dossier.ndaTag : c.dossier.publicTag
    lines.push(`- ${tx(item.title, locale)} — ${tx(item.org, locale)}`)
    lines.push(
      `    ${tx(categoryLabels[item.category], locale)} · ${tx(item.period, locale)} · ${classification}`,
    )
    lines.push(`    ${isPt ? 'Papel' : 'Role'}: ${tx(item.role, locale)}`)
    lines.push(`    ${item.summary[locale]}`)
    lines.push(`    ${isPt ? 'Stack' : 'Stack'}: ${item.stack.join(', ')}`)
    lines.push('')
  })

  lines.push(isPt ? 'MATRIZ TÉCNICA' : 'TECHNICAL MATRIX')
  lines.push(SUB)
  stackGroups.forEach((group) => {
    lines.push(`- ${tx(group.title, locale)} — ${tx(group.desc, locale)}`)
    lines.push(`   ${group.items.join(' · ')}`)
    lines.push('')
  })

  lines.push(isPt ? 'FORMAÇÕES' : 'EDUCATION')
  lines.push(SUB)
  education.forEach((item) => {
    lines.push(`- ${tx(item.title, locale)} — ${tx(item.org, locale)} (${tx(item.status, locale)})`)
  })
  lines.push('')
  lines.push(isPt ? 'CERTIFICAÇÕES' : 'CERTIFICATIONS')
  lines.push(SUB)
  certificates.forEach((item) => {
    lines.push(
      `- ${tx(item.title, locale)} — ${tx(item.org, locale)} · ${item.workload} · ${tx(item.completed, locale)} · ${tx(item.codeLabel, locale)} ${item.code}`,
    )
  })
  lines.push(`- ${c.contact.languagesLabel}: ${c.contact.languagesValue}`)
  lines.push('')
  lines.push(RULE)
  lines.push(isPt ? 'Portfólio completo: caiohenriquemacedo — Edição 2026' : 'Full portfolio: caiohenriquemacedo — 2026 Edition')

  return lines.join('\n')
}
