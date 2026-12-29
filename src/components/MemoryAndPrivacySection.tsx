import {
  BookOpen,
  Brain,
  Database,
  Globe2,
  History,
  Keyboard,
  Shield,
  Sparkles,
} from 'lucide-react'
import { SUPPORTED_LANGUAGES } from '../data/content'
import { COPY } from '../data/locales'
import type { Locale } from '../lib/theme'
import { IconBadge, SectionHeader } from './GlassPrimitives'

interface SectionProps {
  locale: Locale
}

const MEMORY_ICONS = [History, Brain, Sparkles] as const

export function MemoryStudioSection({ locale }: SectionProps) {
  const t = COPY[locale].memorySection

  return (
    <section className="px-4 py-16 sm:px-6 lg:py-22">
      <div className="mx-auto max-w-6xl">
        <SectionHeader title={t.title} desc={t.desc} />

        <div className="mt-7 grid items-stretch gap-5 lg:grid-cols-2">
          {/* Unified Character Card Studio Panel */}
          <div className="lf-glass-regular relative flex flex-col justify-between overflow-hidden rounded-[24px] sm:flex-row">
            <div className="relative z-10 flex flex-1 flex-col justify-between p-6 sm:max-w-[58%]">
              <div>
                <div className="flex items-center gap-2.5">
                  <IconBadge>
                    <BookOpen className="h-[18px] w-[18px]" />
                  </IconBadge>
                  <span className="text-[13px] font-semibold text-[var(--lf-accent)]">
                    Character Card Studio
                  </span>
                </div>
                <h3 className="mt-4 text-[20px] font-bold tracking-tight text-[var(--lf-label)]">
                  {t.cardName}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[var(--lf-label-secondary)]">
                  {t.cardCaption}
                </p>
              </div>

              <div className="mt-6 space-y-2 font-mono text-[12px] text-[var(--lf-label-secondary)]" dir="ltr">
                <div className="rounded-[12px] bg-[var(--lf-fill-soft)] px-3 py-2">
                  NingXi.xml · .lumenflow
                </div>
                <div className="rounded-[12px] bg-[var(--lf-fill-soft)] px-3 py-2">
                  NingXi.world_info.json
                </div>
                <div className="rounded-[12px] bg-[var(--lf-fill-soft)] px-3 py-2">
                  NingXi.growth.json
                </div>
              </div>
            </div>

            <div className="relative flex min-h-[280px] items-end justify-center px-4 pt-4 sm:w-[44%] sm:min-h-0 sm:px-2 sm:pt-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 bottom-0 h-44 rounded-full blur-2xl"
                style={{
                  background:
                    'radial-gradient(circle at 50% 65%, var(--lf-accent-fill) 0%, transparent 72%)',
                }}
              />
              <img
                src="/brand/ningxi-full.png"
                alt="NingXi character preset illustration"
                className="relative z-10 max-h-[340px] w-auto object-contain object-bottom drop-shadow-sm sm:max-h-[364px]"
              />
            </div>
          </div>

          {/* Right: Unified Liquid Glass Grouped List (matches Phone Link & Voice Manager) */}
          <div className="lf-glass-regular flex flex-col justify-center rounded-[24px] p-6">
            <div className="divide-y divide-[var(--lf-hairline)]">
              {t.layers.map((layer, idx) => {
                const Icon = MEMORY_ICONS[idx] ?? Sparkles
                return (
                  <div
                    key={layer.title}
                    className="flex items-start gap-3.5 py-4 first:pt-1 last:pb-1"
                  >
                    <IconBadge>
                      <Icon className="h-[18px] w-[18px]" />
                    </IconBadge>
                    <div className="min-w-0">
                      <h3 className="text-[15.5px] font-semibold text-[var(--lf-label)]">
                        {layer.title}
                      </h3>
                      <p className="mt-1 text-[13.5px] leading-[1.6] text-[var(--lf-label-secondary)]">
                        {layer.desc}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function PrivacyAndErgonomicsSection({ locale }: SectionProps) {
  const t = COPY[locale].privacySection

  return (
    <section className="px-4 py-16 sm:px-6 lg:py-22">
      <div className="mx-auto max-w-6xl">
        <SectionHeader title={t.title} desc={t.desc} />

        <div className="mt-7 grid items-stretch gap-5 lg:grid-cols-2">
          {/* Left: Storage & Security Baseline (iOS grouped divider list) */}
          <div className="lf-glass-regular flex flex-col justify-between rounded-[24px] p-6">
            <div>
              <div className="flex items-center gap-3">
                <IconBadge>
                  <Shield className="h-[18px] w-[18px]" />
                </IconBadge>
                <h3 className="text-[16px] font-semibold text-[var(--lf-label)]">
                  {t.storageTitle}
                </h3>
              </div>

              <div className="mt-4 divide-y divide-[var(--lf-hairline)]">
                {t.storageItems.map((item) => (
                  <div key={item.title} className="flex items-start gap-3 py-4 last:pb-1">
                    <Database className="mt-0.5 h-4 w-4 shrink-0 text-[var(--lf-accent)]" />
                    <div>
                      <div className="text-[14.5px] font-semibold text-[var(--lf-label)]">
                        {item.title}
                      </div>
                      <p className="mt-1 text-[13.5px] leading-[1.58] text-[var(--lf-label-secondary)]">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Unified Panel combining Desktop Shortcuts & 11 Languages via clean divider */}
          <div className="lf-glass-regular flex flex-col justify-between rounded-[24px] p-6">
            <div>
              <div className="flex items-center gap-3">
                <IconBadge>
                  <Keyboard className="h-[18px] w-[18px]" />
                </IconBadge>
                <h3 className="text-[16px] font-semibold text-[var(--lf-label)]">
                  {t.ergonomicsTitle}
                </h3>
              </div>

              <div className="mt-4 divide-y divide-[var(--lf-hairline)] rounded-[16px] bg-[var(--lf-fill-soft)]">
                {t.shortcuts.map((row) => (
                  <div
                    key={row.keys}
                    className="flex items-center justify-between gap-3 px-4 py-2.5 text-[13.5px]"
                  >
                    <span className="text-[var(--lf-label-secondary)]">{row.action}</span>
                    <kbd
                      className="shrink-0 rounded-lg border border-[var(--lf-hairline)] bg-[var(--lf-surface)] px-2.5 py-0.5 font-mono text-[12px] font-medium text-[var(--lf-label)]"
                      dir="ltr"
                    >
                      {row.keys}
                    </kbd>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-[var(--lf-hairline)] pt-5">
              <div className="flex items-center gap-3">
                <IconBadge>
                  <Globe2 className="h-[18px] w-[18px]" />
                </IconBadge>
                <h3 className="text-[16px] font-semibold text-[var(--lf-label)]">
                  {t.languagesTitle}
                </h3>
              </div>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-[var(--lf-label-secondary)]">
                {t.languagesNote}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-full border border-[var(--lf-hairline)] bg-[var(--lf-fill-soft)] px-3 py-1 text-[12.5px] font-medium text-[var(--lf-label)]"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
