export type Locale = 'pt' | 'en'

export type Localized = { pt: string; en: string }

export function tx(value: Localized, locale: Locale): string {
  return value[locale]
}
