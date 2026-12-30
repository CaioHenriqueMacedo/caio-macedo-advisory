'use client'

import { copy } from '@/src/data/copy'
import { certificates, education } from '@/src/data/portfolio'
import { useLocale } from './LocaleProvider'
import { SectionHeading } from './SectionHeading'

export function Credentials() {
  const { locale } = useLocale()
  const c = copy[locale].credentials

  return (
    <section id="formacao" data-band="light" className="band-light relative">
      <div className="relative z-10 px-5 py-24 md:px-10 md:py-36 lg:px-14 lg:py-44">
        <SectionHeading label={c.label} lines={c.title} lead={c.lead} />

        <div className="mt-12 grid grid-cols-1 gap-14 md:mt-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h3 className="label-mono flex items-center gap-3 border-b border-band pb-4 text-band-muted">
              <span aria-hidden className="size-1.5 bg-crimson" />
              {c.educationTitle}
            </h3>
            <ol>
              {education.map((item) => (
                <li key={item.title.pt} className="border-b border-band py-6">
                  <p className="label-mono text-band-muted">{item.kind[locale]}</p>
                  <p className="mt-3 overflow-visible text-pretty font-display text-xl leading-[1.14] tracking-[-0.025em] text-band md:text-[1.6rem]">
                    {item.title[locale]}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-band-muted">
                    {item.org[locale]}
                    <span aria-hidden className="mx-2">
                      ·
                    </span>
                    <span className="tabular-nums">{item.status[locale]}</span>
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-7">
            <h3 className="label-mono flex items-center gap-3 border-b border-band pb-4 text-band-muted">
              <span aria-hidden className="size-1.5 bg-crimson" />
              {c.certificatesTitle}
            </h3>
            <ol>
              {certificates.map((cert) => (
                <li key={cert.title.pt} className="border-b border-band py-6">
                  <p className="overflow-visible text-pretty font-display text-xl leading-[1.14] tracking-[-0.025em] text-band md:text-[1.6rem]">
                    {cert.title[locale]}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-band-muted">{cert.org[locale]}</p>
                  <div className="label-mono mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-band-muted">
                    <span className="tabular-nums">{cert.workload}</span>
                    <span aria-hidden className="h-3 w-px bg-hair-light" />
                    <span className="tabular-nums">{cert.completed[locale]}</span>
                    <span aria-hidden className="h-3 w-px bg-hair-light" />
                    <span className="break-all">
                      {cert.codeLabel[locale]} {cert.code}
                    </span>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-8">
              <p className="label-mono text-band-muted">{c.languagesLabel}</p>
              <p className="mt-2 text-base text-band">{c.languagesValue}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
