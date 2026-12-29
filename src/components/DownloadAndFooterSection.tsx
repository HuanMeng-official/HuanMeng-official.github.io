import { useState } from 'react'
import {
  Download,
  ExternalLink,
  Terminal,
} from 'lucide-react'
import { APP_META, LINKS, OS_PLATFORMS, type OsPlatformId } from '../data/content'
import { COPY } from '../data/locales'
import type { Locale } from '../lib/theme'
import { GitHubIcon, IconBadge, SectionHeader, SegmentedControl } from './GlassPrimitives'
import { BuildTerminal } from './aceternity/BuildTerminal'

interface DownloadSectionProps {
  locale: Locale
}

export function DownloadSection({ locale }: DownloadSectionProps) {
  const t = COPY[locale].downloadSection
  const [selectedOs, setSelectedOs] = useState<OsPlatformId>('windows')
  const [copied, setCopied] = useState(false)

  const currentOs = OS_PLATFORMS.find((item) => item.id === selectedOs) ?? OS_PLATFORMS[0]

  const options = OS_PLATFORMS.map((item) => ({
    id: item.id,
    label: item.label,
  }))

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentOs.buildCmd)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard write may be unavailable in restricted contexts.
    }
  }

  return (
    <section id="download" className="px-4 py-16 sm:px-6 lg:py-22">
      <div className="mx-auto max-w-6xl">
        {/* Consistent open canvas header + spring OS switcher */}
        <SectionHeader title={t.title} desc={t.desc} />

        <div className="mt-6 flex max-w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <SegmentedControl
            options={options}
            value={selectedOs}
            onChange={(next) => {
              setSelectedOs(next)
              setCopied(false)
            }}
          />
        </div>

        {/* Equal-Height Two-Panel Liquid Glass Layout (no giant outer wrapper) */}
        <div className="mt-6 grid items-stretch gap-5 lg:grid-cols-2">
          {/* Left Panel: Platform Requirements, Notes & CTAs */}
          <div className="lf-glass-regular flex flex-col justify-between gap-6 rounded-[24px] p-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--lf-hairline)] pb-4">
                <span className="text-[17px] font-semibold text-[var(--lf-label)] tabular-nums">
                  {currentOs.label} · v{APP_META.version}
                </span>
                <span
                  className="rounded-full border border-[var(--lf-hairline)] bg-[var(--lf-fill-soft)] px-3 py-1 font-mono text-[12px] text-[var(--lf-label-secondary)]"
                  dir="ltr"
                >
                  {currentOs.artifact}
                </span>
              </div>

              <div className="mt-4 divide-y divide-[var(--lf-hairline)]">
                <div className="pb-4">
                  <div className="text-[12.5px] font-semibold text-[var(--lf-label-secondary)]">
                    {t.reqLabel}
                  </div>
                  <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[var(--lf-label)]">
                    {t.osCopy[currentOs.id].req}
                  </p>
                </div>

                <div className="pt-4">
                  <div className="text-[12.5px] font-semibold text-[var(--lf-label-secondary)]">
                    {t.noteLabel}
                  </div>
                  <p className="mt-1.5 text-[14px] leading-[1.65] text-[var(--lf-label-secondary)]">
                    {t.osCopy[currentOs.id].note}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={LINKS.releases}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[14.5px] font-semibold text-white transition-opacity hover:opacity-95"
                style={{ backgroundColor: 'var(--lf-accent)' }}
              >
                <Download className="h-4 w-4" />
                <span>{t.releaseCta}</span>
              </a>
              <a
                href={LINKS.repo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--lf-hairline)] bg-[var(--lf-fill-soft)] px-5 py-2.5 text-[14.5px] font-medium text-[var(--lf-label)] transition-colors hover:bg-[var(--lf-hover)]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>{t.sourceCta}</span>
              </a>
            </div>
          </div>

          {/* Right Panel: Animated Build Terminal */}
          <div className="lf-glass-regular flex flex-col justify-between gap-4 rounded-[24px] p-6">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <IconBadge>
                  <Terminal className="h-[18px] w-[18px]" />
                </IconBadge>
                <h3 className="text-[16px] font-semibold text-[var(--lf-label)]">
                  {t.buildLabel}
                </h3>
              </div>
              <span
                className="font-mono text-[12px] text-[var(--lf-label-tertiary)]"
                dir="ltr"
              >
                {APP_META.flutterMin}
              </span>
            </div>

            <BuildTerminal
              osId={currentOs.id}
              osLabel={currentOs.label}
              buildCmd={currentOs.buildCmd}
              copyLabel={t.copy}
              copiedLabel={t.copied}
              copied={copied}
              onCopy={() => void handleCopy()}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export function Footer({ locale }: DownloadSectionProps) {
  const t = COPY[locale].footer

  return (
    <footer className="px-4 pt-4 pb-12 sm:px-6">
      <div className="mx-auto max-w-6xl border-t border-[var(--lf-hairline)] pt-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <img
              src="/brand/logo.png"
              alt="LumenFlow"
              className="h-9 w-9 rounded-[10px] object-cover ring-1 ring-[var(--lf-hairline)]"
            />
            <div>
              <div className="text-[15.5px] font-semibold text-[var(--lf-label)]">
                LumenFlow
              </div>
              <p className="text-[13px] text-[var(--lf-label-secondary)]">
                {t.tagline}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13.5px] font-medium text-[var(--lf-label-secondary)]">
            <a
              href={LINKS.repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-[var(--lf-label)]"
            >
              {t.repo}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={LINKS.releases}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--lf-label)]"
            >
              {t.releases}
            </a>
            <a
              href={locale === 'zh' ? LINKS.formatSpecZh : LINKS.formatSpecEn}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--lf-label)]"
            >
              {t.formatSpec}
            </a>
            <a
              href={LINKS.issues}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--lf-label)]"
            >
              {t.issues}
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 text-[12.5px] text-[var(--lf-label-tertiary)] sm:flex-row">
          <p>{t.licenseLine}</p>
          <p>
            {t.developerLabel}:{' '}
            <a
              href={LINKS.developer}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-[var(--lf-label-secondary)] hover:text-[var(--lf-label)]"
            >
              幻梦official
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
