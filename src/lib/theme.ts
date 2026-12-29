export type ThemeMode = 'light' | 'dark'

export type Locale =
  | 'zh'
  | 'en'
  | 'ja'
  | 'ko'
  | 'de'
  | 'es'
  | 'fr'
  | 'pt'
  | 'ru'
  | 'ar'

export interface LocaleOption {
  readonly id: Locale
  readonly nativeName: string
  readonly htmlLang: string
  readonly dir: 'ltr' | 'rtl'
}

/** Official website languages (aligned with LumenFlow, excluding the app's lzh Easter egg) */
export const LOCALE_OPTIONS: readonly LocaleOption[] = [
  { id: 'zh', nativeName: '简体中文', htmlLang: 'zh-CN', dir: 'ltr' },
  { id: 'en', nativeName: 'English', htmlLang: 'en', dir: 'ltr' },
  { id: 'ja', nativeName: '日本語', htmlLang: 'ja', dir: 'ltr' },
  { id: 'ko', nativeName: '한국어', htmlLang: 'ko', dir: 'ltr' },
  { id: 'de', nativeName: 'Deutsch', htmlLang: 'de', dir: 'ltr' },
  { id: 'es', nativeName: 'Español', htmlLang: 'es', dir: 'ltr' },
  { id: 'fr', nativeName: 'Français', htmlLang: 'fr', dir: 'ltr' },
  { id: 'pt', nativeName: 'Português', htmlLang: 'pt', dir: 'ltr' },
  { id: 'ru', nativeName: 'Русский', htmlLang: 'ru', dir: 'ltr' },
  { id: 'ar', nativeName: 'العربية', htmlLang: 'ar', dir: 'rtl' },
] as const

export function getLocaleOption(locale: Locale): LocaleOption {
  return LOCALE_OPTIONS.find((item) => item.id === locale) ?? LOCALE_OPTIONS[0]
}

export function applyThemeMode(mode: ThemeMode): void {
  const root = document.documentElement
  root.dataset.theme = mode

  const hex = mode === 'dark' ? '#0A84FF' : '#007AFF'
  root.style.setProperty('--lf-accent', hex)
  root.style.setProperty(
    '--lf-accent-fill',
    mode === 'dark' ? 'rgba(10, 132, 255, 0.18)' : 'rgba(0, 122, 255, 0.11)',
  )
  root.style.setProperty(
    '--lf-accent-border',
    mode === 'dark' ? 'rgba(10, 132, 255, 0.44)' : 'rgba(0, 122, 255, 0.34)',
  )
}
