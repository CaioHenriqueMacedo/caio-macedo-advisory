'use client'

import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { useRef, useState, type ChangeEvent, type FormEvent, type RefObject } from 'react'
import { copy } from '@/src/data/copy'
import { PROFILE, credentials } from '@/src/data/portfolio'
import { copyText } from '@/src/lib/export'
import { useLocale } from './LocaleProvider'
import { SectionHeading } from './SectionHeading'

interface FormValues {
  name: string
  email: string
  message: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const INITIAL_VALUES: FormValues = { name: '', email: '', message: '' }

export function Contact() {
  const { locale } = useLocale()
  const full = copy[locale]
  const c = full.contact
  const f = c.form
  const [emailState, setEmailState] = useState<'idle' | 'copied' | 'error'>('idle')
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES)
  const [errors, setErrors] = useState<FormErrors>({})
  const [draftHref, setDraftHref] = useState('')
  const [draftStatus, setDraftStatus] = useState<'idle' | 'draft' | 'copied'>('idle')

  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const messageRef = useRef<HTMLTextAreaElement>(null)
  const fieldRefs: Record<keyof FormValues, RefObject<HTMLInputElement | HTMLTextAreaElement | null>> = {
    name: nameRef,
    email: emailRef,
    message: messageRef,
  }

  const handleCopyEmail = async () => {
    const ok = await copyText(PROFILE.email)
    setEmailState(ok ? 'copied' : 'error')
    window.setTimeout(() => setEmailState('idle'), 2400)
  }

  const handleChange =
    (field: keyof FormValues) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { value } = event.target
      setValues((previous) => ({ ...previous, [field]: value }))
      setErrors((previous) => (previous[field] ? { ...previous, [field]: undefined } : previous))
      if (draftStatus !== 'idle') setDraftStatus('idle')
    }

  const validate = (input: FormValues): FormErrors => {
    const next: FormErrors = {}
    if (input.name.trim().length < 2) next.name = f.errors.name
    if (!EMAIL_RE.test(input.email.trim())) next.email = f.errors.email
    if (input.message.trim().length < 10) next.message = f.errors.message
    return next
  }

  const buildMessage = () =>
    `${values.message.trim()}\n\n—\n${values.name.trim()}\n${values.email.trim()}`

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    const firstInvalid = (Object.keys(nextErrors) as (keyof FormValues)[])[0]
    if (firstInvalid) {
      fieldRefs[firstInvalid].current?.focus()
      setDraftStatus('idle')
      return
    }

    const subject =
      locale === 'pt'
        ? `Contato pelo portfólio — ${values.name.trim()}`
        : `Portfolio enquiry — ${values.name.trim()}`
    const href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildMessage())}`
    setDraftHref(href)
    setDraftStatus('draft')
    window.location.href = href
  }

  const handleCopyMessage = async () => {
    const ok = await copyText(buildMessage())
    if (ok) {
      setDraftStatus('copied')
      window.setTimeout(() => setDraftStatus('draft'), 2400)
    }
  }

  const socials = [
    { label: c.linkedinLabel, href: PROFILE.linkedin },
    { label: c.githubLabel, href: PROFILE.github },
  ]

  return (
    <section id="contato" data-band="light" className="band-light relative">
      <div className="relative z-10 px-5 py-24 md:px-10 md:py-36 lg:px-14 lg:py-44">
        <SectionHeading index="06" label={c.label} lines={c.title} />

        <div className="mt-12 grid grid-cols-12 gap-x-6 gap-y-16 md:mt-16">
          <div className="col-span-12 lg:col-span-5">
            <h3 className="label-mono border-b border-band pb-4 text-band-muted">{c.credTitle}</h3>
            <ol>
              {credentials.map((credential) => (
                <li key={credential.title.pt} className="border-b border-band py-5">
                  <div className="label-mono flex items-center justify-between gap-4 text-band-muted">
                    <span>{credential.kind[locale]}</span>
                    <span className="tabular-nums">{credential.year[locale]}</span>
                  </div>
                  <p className="mt-2 font-display text-xl leading-[1.1] tracking-[-0.02em] text-band">
                    {credential.title[locale]}
                  </p>
                  <p className="mt-1.5 text-sm text-band-muted">{credential.org}</p>
                </li>
              ))}
              <li className="py-5">
                <p className="label-mono text-band-muted">{c.languagesLabel}</p>
                <p className="mt-2 text-base text-band">{c.languagesValue}</p>
              </li>
            </ol>
          </div>

          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <h3 className="font-display text-[1.9rem] font-medium leading-[1.05] tracking-[-0.035em] text-band md:text-[2.4rem]">
              {c.inviteTitle}
            </h3>
            <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-band-muted md:text-lg">
              {c.inviteBody}
            </p>

            <div className="mt-8 border-y border-band py-5">
              <p className="label-mono text-band-muted">{c.emailLabel}</p>
              <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="break-all font-display text-[1.3rem] leading-tight tracking-[-0.025em] text-band underline decoration-[var(--band-border)] decoration-1 underline-offset-[6px] transition-colors duration-300 hover:decoration-[var(--band-ink)] sm:text-[1.5rem]"
                >
                  {PROFILE.email}
                </a>
                <button type="button" onClick={handleCopyEmail} className="btn btn-hairline shrink-0">
                  {emailState === 'copied' ? (
                    <Check aria-hidden className="size-4 text-rust" strokeWidth={1.5} />
                  ) : (
                    <Copy aria-hidden className="size-4" strokeWidth={1.5} />
                  )}
                  {emailState === 'copied' ? c.copied : c.copy}
                </button>
              </div>
              <p role="status" aria-live="polite" className="label-mono mt-3 min-h-4 text-band-muted">
                {emailState === 'copied'
                  ? full.status.emailCopied
                  : emailState === 'error'
                    ? full.status.emailCopyError
                    : ''}
              </p>
            </div>

            <ul>
              {socials.map((link) => (
                <li key={link.label} className="border-b border-band">
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between py-4"
                  >
                    <span className="label-mono text-band">{link.label}</span>
                    <ArrowUpRight
                      aria-hidden
                      className="size-4 text-band-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      strokeWidth={1.5}
                    />
                  </a>
                </li>
              ))}
            </ul>

            <form noValidate onSubmit={handleSubmit} className="mt-12" aria-labelledby="contact-form-title">
              <h4 id="contact-form-title" className="label-mono border-b border-band pb-4 text-band">
                {c.formTitle}
              </h4>

              <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="label-mono text-band-muted">
                    {f.name}
                  </label>
                  <input
                    ref={nameRef}
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder={f.namePh}
                    value={values.name}
                    onChange={handleChange('name')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="field mt-2"
                  />
                  {errors.name ? (
                    <p id="contact-name-error" className="mt-2 text-sm text-crimson-deep">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="contact-email" className="label-mono text-band-muted">
                    {f.email}
                  </label>
                  <input
                    ref={emailRef}
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    inputMode="email"
                    placeholder={f.emailPh}
                    value={values.email}
                    onChange={handleChange('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="field mt-2"
                  />
                  {errors.email ? (
                    <p id="contact-email-error" className="mt-2 text-sm text-crimson-deep">
                      {errors.email}
                    </p>
                  ) : null}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="contact-message" className="label-mono text-band-muted">
                    {f.message}
                  </label>
                  <textarea
                    ref={messageRef}
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    placeholder={f.messagePh}
                    value={values.message}
                    onChange={handleChange('message')}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className="field mt-2 resize-y"
                  />
                  {errors.message ? (
                    <p id="contact-message-error" className="mt-2 text-sm text-crimson-deep">
                      {errors.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <button type="submit" className="btn btn-solid w-full sm:w-auto">
                  {f.submit}
                  <Mail aria-hidden className="size-4" strokeWidth={1.5} />
                </button>
                <p className="max-w-[40ch] text-sm leading-relaxed text-band-muted">{c.formNote}</p>
              </div>

              {draftStatus !== 'idle' ? (
                <div role="status" aria-live="polite" className="mt-6 border border-band bg-paper-sunk p-4">
                  <p className="flex items-start gap-2 text-sm text-band">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-rust" strokeWidth={1.5} />
                    {f.success}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-band-muted">
                    {f.successHint}{' '}
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="break-all text-band underline decoration-1 underline-offset-4"
                    >
                      {PROFILE.email}
                    </a>
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
                    <a
                      href={draftHref || `mailto:${PROFILE.email}`}
                      className="label-mono text-band underline decoration-1 underline-offset-4"
                    >
                      {c.mailto}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="label-mono inline-flex items-center gap-2 text-band underline decoration-1 underline-offset-4"
                    >
                      {draftStatus === 'copied' ? (
                        <Check aria-hidden className="size-3.5 text-rust" strokeWidth={1.5} />
                      ) : (
                        <Copy aria-hidden className="size-3.5" strokeWidth={1.5} />
                      )}
                      {draftStatus === 'copied' ? f.messageCopied : f.copyMessage}
                    </button>
                  </div>
                </div>
              ) : null}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
