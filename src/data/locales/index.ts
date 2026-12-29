import { LOCALE_OPTIONS, type Locale } from '../../lib/theme'
import { ja, ko } from './east_asia'
import { de, es, fr } from './europe_1'
import { ar, pt, ru } from './europe_2_ar'
import type { SiteCopy } from './types'
import { en, zh } from './zh_en_lzh'

export type { SiteCopy } from './types'

export const COPY: Record<Locale, SiteCopy> = {
  zh,
  en,
  ja,
  ko,
  de,
  es,
  fr,
  pt,
  ru,
  ar,
}

const VALID_LOCALES = new Set<string>(LOCALE_OPTIONS.map((item) => item.id))

export function resolveInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'zh'
  const saved = window.localStorage.getItem('lf-site-locale')
  if (saved && VALID_LOCALES.has(saved)) {
    return saved as Locale
  }

  const browserLang = navigator.language.toLowerCase()
  if (browserLang.startsWith('zh')) return 'zh'
  if (browserLang.startsWith('ja')) return 'ja'
  if (browserLang.startsWith('ko')) return 'ko'
  if (browserLang.startsWith('de')) return 'de'
  if (browserLang.startsWith('es')) return 'es'
  if (browserLang.startsWith('fr')) return 'fr'
  if (browserLang.startsWith('pt')) return 'pt'
  if (browserLang.startsWith('ru')) return 'ru'
  if (browserLang.startsWith('ar')) return 'ar'
  return 'en'
}
