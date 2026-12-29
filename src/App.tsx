import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { DownloadSection, Footer } from './components/DownloadAndFooterSection'
import { HeroSection } from './components/HeroSection'
import {
  ImageGenerationSection,
  PhoneLinkSection,
} from './components/ImageAndPhoneLinkSection'
import {
  MemoryStudioSection,
  PrivacyAndErgonomicsSection,
} from './components/MemoryAndPrivacySection'
import { Navbar } from './components/Navbar'
import { PlatformsSection } from './components/PlatformsSection'
import { ToolsSection } from './components/ToolsSection'
import { VoiceSection } from './components/VoiceSection'
import { COPY, resolveInitialLocale } from './data/locales'
import { applyThemeMode, getLocaleOption, type Locale, type ThemeMode } from './lib/theme'

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light'
  const saved = window.localStorage.getItem('lf-site-theme')
  if (saved === 'light' || saved === 'dark') return saved
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme)
  const [locale, setLocale] = useState<Locale>(resolveInitialLocale)

  useEffect(() => {
    applyThemeMode(theme)
    window.localStorage.setItem('lf-site-theme', theme)
  }, [theme])

  useEffect(() => {
    const option = getLocaleOption(locale)
    document.documentElement.lang = option.htmlLang
    document.documentElement.dir = option.dir
    document.title = COPY[locale].pageTitle
    window.localStorage.setItem('lf-site-locale', locale)
  }, [locale])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-svh">
        <Navbar
          locale={locale}
          onLocaleChange={setLocale}
          theme={theme}
          onThemeToggle={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        />

        <main>
          <HeroSection locale={locale} theme={theme} />
          <PlatformsSection locale={locale} />
          <VoiceSection locale={locale} />
          <ToolsSection locale={locale} />
          <ImageGenerationSection locale={locale} />
          <PhoneLinkSection locale={locale} />
          <MemoryStudioSection locale={locale} />
          <PrivacyAndErgonomicsSection locale={locale} />
          <DownloadSection locale={locale} />
        </main>

        <Footer locale={locale} />
      </div>
    </MotionConfig>
  )
}
