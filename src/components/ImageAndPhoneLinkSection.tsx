import {
  ArrowLeftRight,
  Cpu,
  Eye,
  Image as ImageIcon,
  Laptop,
  Lock,
  RefreshCw,
  Smartphone,
  Terminal,
  Wifi,
} from 'lucide-react'
import { COPY } from '../data/locales'
import type { Locale } from '../lib/theme'
import { IconBadge, SectionHeader } from './GlassPrimitives'
import { AnimatedBeam } from './aceternity/AnimatedBeam'

interface ImageAndPhoneLinkProps {
  locale: Locale
}

export function ImageGenerationSection({ locale }: ImageAndPhoneLinkProps) {
  const t = COPY[locale].imageSection

  return (
    <section id="ecosystem" className="px-4 py-16 sm:px-6 lg:py-22">
      <div className="mx-auto max-w-6xl">
        <SectionHeader title={t.title} desc={t.desc} />

        <div className="mt-7 grid items-stretch gap-5 lg:grid-cols-2">
          {/* Cloud & Relay Panel */}
          <div className="lf-glass-regular flex flex-col justify-between rounded-[24px] p-6">
            <div>
              <div className="flex items-center gap-3">
                <IconBadge>
                  <ImageIcon className="h-[18px] w-[18px]" />
                </IconBadge>
                <h3 className="text-[17px] font-semibold text-[var(--lf-label)]">
                  {t.cloudTitle}
                </h3>
              </div>

              <p className="mt-3 text-[14px] leading-[1.65] text-[var(--lf-label-secondary)]">
                {t.cloudDesc}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {t.cloudModels.map((model) => (
                  <span
                    key={model}
                    className="rounded-full border border-[var(--lf-hairline)] bg-[var(--lf-fill-soft)] px-3 py-1 text-[12.5px] font-medium text-[var(--lf-label)]"
                  >
                    {model}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-[16px] bg-[var(--lf-fill-soft)] p-4">
              <Eye className="mt-0.5 h-4 w-4 shrink-0 text-[var(--lf-accent)]" />
              <div>
                <div className="text-[14px] font-semibold text-[var(--lf-label)]">
                  {t.visionLoopTitle}
                </div>
                <p className="mt-1 text-[13px] leading-relaxed text-[var(--lf-label-secondary)]">
                  {t.visionLoopDesc}
                </p>
              </div>
            </div>
          </div>

          {/* Local / LAN ComfyUI Panel */}
          <div className="lf-glass-regular flex flex-col justify-between rounded-[24px] p-6">
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <IconBadge>
                    <Cpu className="h-[18px] w-[18px]" />
                  </IconBadge>
                  <h3 className="text-[17px] font-semibold text-[var(--lf-label)]">
                    {t.comfyTitle}
                  </h3>
                </div>
                <span className="rounded-full bg-[var(--lf-fill-soft)] px-3 py-1 font-mono text-[12px] text-[var(--lf-label-secondary)]" dir="ltr">
                  localhost / LAN
                </span>
              </div>

              <p className="mt-3 text-[14px] leading-[1.65] text-[var(--lf-label-secondary)]">
                {t.comfyDesc}
              </p>
            </div>

            <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
              <div className="rounded-[16px] bg-[var(--lf-fill-soft)] p-4">
                <div className="text-[14.5px] font-semibold text-[var(--lf-label)]">
                  {t.comfyStandardTitle}
                </div>
                <p className="mt-1.5 text-[13px] leading-[1.58] text-[var(--lf-label-secondary)]">
                  {t.comfyStandardDesc}
                </p>
              </div>

              <div className="rounded-[16px] bg-[var(--lf-accent-fill)] p-4">
                <div className="text-[14.5px] font-semibold text-[var(--lf-accent)]">
                  {t.comfyCustomTitle}
                </div>
                <p className="mt-1.5 text-[13px] leading-[1.58] text-[var(--lf-label-secondary)]">
                  {t.comfyCustomDesc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const PHONE_LINK_ICONS = [ArrowLeftRight, Terminal, RefreshCw] as const

export function PhoneLinkSection({ locale }: ImageAndPhoneLinkProps) {
  const t = COPY[locale].phoneLinkSection

  return (
    <section className="px-4 py-16 sm:px-6 lg:py-22">
      <div className="mx-auto max-w-6xl">
        <SectionHeader title={t.title} desc={t.desc} />

        <div className="mt-7 grid items-stretch gap-5 lg:grid-cols-2">
          {/* Left: Unified Liquid Glass Grouped List (zero nested boxes) */}
          <div className="lf-glass-regular flex flex-col justify-center rounded-[24px] p-6">
            <div className="divide-y divide-[var(--lf-hairline)]">
              {t.features.map((feat, idx) => {
                const Icon = PHONE_LINK_ICONS[idx] ?? Wifi
                return (
                  <div
                    key={feat.title}
                    className="flex items-start gap-3.5 py-4 first:pt-1 last:pb-1"
                  >
                    <IconBadge>
                      <Icon className="h-[18px] w-[18px]" />
                    </IconBadge>
                    <div className="min-w-0">
                      <h3 className="text-[15.5px] font-semibold text-[var(--lf-label)]">
                        {feat.title}
                      </h3>
                      <p className="mt-1 text-[13.5px] leading-[1.6] text-[var(--lf-label-secondary)]">
                        {feat.desc}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right: Equal-Height LAN Pairing Diagram Panel */}
          <div className="lf-glass-regular flex flex-col justify-between rounded-[24px] p-6">
            {/* Desktop Node */}
            <div className="w-full rounded-[16px] bg-[var(--lf-fill-soft)] p-4">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[14px] font-semibold text-[var(--lf-label)]">
                  <Laptop className="h-4 w-4 text-[var(--lf-accent)]" />
                  {t.desktopLabel}
                </span>
                <span className="h-2 w-2 rounded-full bg-[var(--lf-green)]" />
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5 text-[12px] text-[var(--lf-label-secondary)]">
                <span className="rounded-full bg-[var(--lf-surface)]/85 px-2.5 py-0.5">
                  Terminal
                </span>
                <span className="rounded-full bg-[var(--lf-surface)]/85 px-2.5 py-0.5">
                  Computer Use
                </span>
                <span className="rounded-full bg-[var(--lf-surface)]/85 px-2.5 py-0.5">
                  MCP &amp; ComfyUI
                </span>
              </div>
            </div>

            {/* Encrypted LAN Bridge with Animated Bidirectional Beams */}
            <div className="flex flex-1 flex-col items-center justify-center gap-1.5 py-3">
              <AnimatedBeam direction="vertical" bidirectional className="h-8" />
              <div className="flex items-center gap-2 rounded-full border border-[var(--lf-accent-border)] bg-[var(--lf-accent-fill)] px-4 py-1.5 text-[12.5px] font-semibold text-[var(--lf-accent)]">
                <Wifi className="h-3.5 w-3.5" />
                <span>{t.lanPill}</span>
                <Lock className="h-3.5 w-3.5" />
              </div>
              <div className="flex items-center gap-2 font-mono text-[12px] text-[var(--lf-label-tertiary)] tabular-nums" dir="ltr">
                <ArrowLeftRight className="h-3.5 w-3.5" />
                <span>QR / 6-Digit Pairing · 842 916</span>
              </div>
              <AnimatedBeam direction="vertical" bidirectional className="h-8" />
            </div>

            {/* Mobile Node */}
            <div className="w-full rounded-[16px] bg-[var(--lf-fill-soft)] p-4">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[14px] font-semibold text-[var(--lf-label)]">
                  <Smartphone className="h-4 w-4 text-[var(--lf-accent)]" />
                  {t.phoneLabel}
                </span>
                <span className="text-[12px] font-medium text-[var(--lf-green)]">
                  {t.pairedBadge}
                </span>
              </div>
              <p className="mt-2 text-[13px] text-[var(--lf-label-secondary)]">
                {t.phoneNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
