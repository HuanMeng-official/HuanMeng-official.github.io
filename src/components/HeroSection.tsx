import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download } from 'lucide-react'
import { LINKS } from '../data/content'
import { COPY } from '../data/locales'
import type { Locale, ThemeMode } from '../lib/theme'
import { GitHubIcon, SegmentedControl } from './GlassPrimitives'
import { AuroraSpotlight } from './aceternity/AuroraSpotlight'
import { ContainerScroll } from './aceternity/ContainerScroll'

interface HeroSectionProps {
  locale: Locale
  theme: ThemeMode
}

type DevicePreviewMode = 'desktop' | 'mobile'

function getInitialDeviceMode(): DevicePreviewMode {
  if (typeof window === 'undefined') return 'desktop'
  return window.innerWidth < 768 ? 'mobile' : 'desktop'
}

export function HeroSection({ locale, theme }: HeroSectionProps) {
  const t = COPY[locale].hero
  const p = t.preview
  const [deviceMode, setDeviceMode] = useState<DevicePreviewMode>(getInitialDeviceMode)

  const deviceOptions: { id: DevicePreviewMode; label: string }[] = [
    { id: 'desktop', label: p.desktopView },
    { id: 'mobile', label: p.mobileView },
  ]

  const desktopSrc =
    theme === 'dark' ? '/brand/preview-desktop-dark.jpg' : '/brand/preview-desktop-light.jpg'
  const mobileSrc =
    theme === 'dark' ? '/brand/preview-mobile-dark.jpg' : '/brand/preview-mobile-light.jpg'

  return (
    <section
      id="overview"
      className="relative px-4 pt-28 pb-16 sm:px-6 sm:pt-32 lg:pt-36 lg:pb-24"
    >
      <AuroraSpotlight />
      <div className="mx-auto max-w-6xl">
        {/* Hero Copy */}
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-[36px] leading-[1.14] font-bold tracking-[-0.03em] text-[var(--lf-label)] sm:text-[50px] lg:text-[56px]">
            {t.title}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-[16px] leading-[1.68] text-[var(--lf-label-secondary)] sm:text-[17.5px]">
            {t.subtitle}
          </p>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={LINKS.releases}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-[15px] font-semibold text-white shadow-sm transition-all duration-150 hover:opacity-95 active:scale-[0.98]"
              style={{ backgroundColor: 'var(--lf-accent)' }}
            >
              <Download className="h-4 w-4" />
              <span>{t.ctaDownload}</span>
            </a>
            <a
              href={LINKS.repo}
              target="_blank"
              rel="noreferrer"
              className="lf-glass-regular inline-flex items-center gap-2 rounded-full px-6 py-3 text-[15px] font-medium text-[var(--lf-label)] transition-all duration-150 hover:bg-[var(--lf-surface)] active:scale-[0.98]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>{t.ctaGithub}</span>
            </a>
          </div>

          <p className="mt-5 text-[13px] font-medium text-[var(--lf-label-tertiary)] tabular-nums">
            {t.metaLine}
          </p>

          {/* Real Desktop / Mobile Screenshot Switcher */}
          <div className="mt-7 flex justify-center">
            <SegmentedControl
              options={deviceOptions}
              value={deviceMode}
              onChange={setDeviceMode}
            />
          </div>
        </div>

        {/* Real LumenFlow Desktop & Mobile Screenshots (Light & Dark synced with site theme) */}
        <ContainerScroll className="mt-6">
          <AnimatePresence mode="wait">
            {deviceMode === 'desktop' ? (
              <motion.div
                key={`desktop-${theme}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="lf-glass-elevated mx-auto max-w-5xl overflow-hidden rounded-[26px] p-2 sm:p-3"
              >
                <img
                  src={desktopSrc}
                  alt={`LumenFlow ${p.desktopView}`}
                  className="block h-auto w-full rounded-[18px] border border-[var(--lf-hairline)] object-cover"
                />
              </motion.div>
            ) : (
              <motion.div
                key={`mobile-${theme}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="lf-glass-elevated mx-auto w-full max-w-[356px] overflow-hidden rounded-[38px] p-2.5"
              >
                <img
                  src={mobileSrc}
                  alt={`LumenFlow ${p.mobileView}`}
                  className="block h-auto w-full rounded-[30px] border border-[var(--lf-hairline)] object-cover"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </ContainerScroll>
      </div>
    </section>
  )
}
