import { useState } from 'react'
import { AudioLines, Check, Mic, ShieldCheck, Volume2 } from 'lucide-react'
import { COPY } from '../data/locales'
import type { Locale } from '../lib/theme'
import { IconBadge, SectionHeader, SegmentedControl } from './GlassPrimitives'
import { AnimatedBeam } from './aceternity/AnimatedBeam'

interface VoiceSectionProps {
  locale: Locale
}

type TtsSampleId = 'zh-en' | 'en' | 'ja' | 'fr'

interface TtsSample {
  readonly id: TtsSampleId
  readonly langTag: string
  readonly text: string
  readonly engine: string
}

const TTS_SAMPLES: readonly TtsSample[] = [
  {
    id: 'zh-en',
    langTag: '中英混排',
    text: '今天用 LumenFlow 测了一下 ONNX Runtime 的离线 TTS 效果，响应非常快。',
    engine: 'Matcha ZH/EN + Vocos 16kHz',
  },
  {
    id: 'en',
    langTag: 'English',
    text: 'Every model runs inside a dedicated background Isolate with SHA-256 verification.',
    engine: 'Supertonic 3 (INT8)',
  },
  {
    id: 'ja',
    langTag: '日本語',
    text: 'オフライン環境でも、自然なイントネーションでメッセージをリアルタイム朗読します。',
    engine: 'Supertonic 3 (INT8)',
  },
  {
    id: 'fr',
    langTag: 'Français',
    text: 'Vos enregistrements restent sur votre appareil, sans aucun envoi vers le cloud.',
    engine: 'Supertonic 3 (INT8)',
  },
] as const

export function VoiceSection({ locale }: VoiceSectionProps) {
  const t = COPY[locale].voiceSection
  const [sampleId, setSampleId] = useState<TtsSampleId>('zh-en')
  const activeSample = TTS_SAMPLES.find((s) => s.id === sampleId) ?? TTS_SAMPLES[0]

  const ttsOptions = TTS_SAMPLES.map((s) => ({
    id: s.id,
    label: s.langTag,
  }))

  return (
    <section id="voice" className="px-4 py-16 sm:px-6 lg:py-22">
      <div className="mx-auto max-w-6xl">
        <SectionHeader title={t.title} desc={t.desc} />

        {/* Row 1: ASR Pipeline inside a single 24px Liquid Glass panel */}
        <div className="lf-glass-regular mt-7 rounded-[24px] p-6">
          <div className="flex items-center gap-3">
            <IconBadge>
              <Mic className="h-[18px] w-[18px]" />
            </IconBadge>
            <h3 className="text-[16px] font-semibold text-[var(--lf-label)]">
              {t.asrTitle}
            </h3>
          </div>

          <div className="mt-5 grid items-stretch gap-3 md:grid-cols-[1fr_28px_1fr_28px_1fr]">
            {t.asrSteps.map((step, index) => (
              <div key={step.label} className="contents">
                <div className="rounded-[16px] bg-[var(--lf-fill-soft)] p-4">
                  <div className="text-[14.5px] font-semibold text-[var(--lf-label)]">
                    {step.label}
                  </div>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[var(--lf-label-secondary)]">
                    {step.detail}
                  </p>
                </div>
                {index < t.asrSteps.length - 1 && (
                  <div className="hidden items-center md:flex">
                    <AnimatedBeam direction="horizontal" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Equal-height TTS Router & Model Integrity Panels */}
        <div className="mt-5 grid items-stretch gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          {/* Interactive Per-Sentence TTS Router */}
          <div className="lf-glass-regular flex flex-col justify-between rounded-[24px] p-6">
            <div>
              <div className="flex items-center gap-3">
                <IconBadge>
                  <Volume2 className="h-[18px] w-[18px]" />
                </IconBadge>
                <h3 className="text-[16px] font-semibold text-[var(--lf-label)]">
                  {t.ttsTitle}
                </h3>
              </div>

              <p className="mt-3 text-[13.5px] text-[var(--lf-label-secondary)]">
                {t.ttsPrompt}
              </p>

              <div className="mt-3.5 flex max-w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <SegmentedControl
                  options={ttsOptions}
                  value={sampleId}
                  onChange={setSampleId}
                  compact
                />
              </div>

              <div className="mt-4 rounded-[16px] bg-[var(--lf-fill-soft)] p-4">
                <p className="text-[14.5px] leading-relaxed text-[var(--lf-label)]" dir="ltr">
                  “{activeSample.text}”
                </p>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--lf-hairline)] pt-3">
                  <span className="text-[12px] text-[var(--lf-label-tertiary)]">
                    {t.ttsRouteLabel}
                  </span>
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--lf-accent-fill)] px-3 py-1 font-mono text-[12px] font-semibold text-[var(--lf-accent)]"
                    dir="ltr"
                  >
                    <AudioLines className="h-3.5 w-3.5" />
                    {activeSample.engine}
                  </span>
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-[var(--lf-label-secondary)]">
                  {t.ttsNotes[activeSample.id]}
                </p>
              </div>
            </div>

            <ul className="mt-4 space-y-1.5 border-t border-[var(--lf-hairline)] pt-4">
              {t.ttsGuarantees.map((line) => (
                <li
                  key={line}
                  className="flex items-start gap-2 text-[13px] text-[var(--lf-label-secondary)]"
                >
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--lf-accent)]" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Model Manager & Integrity (iOS grouped divider list, zero box-in-box) */}
          <div className="lf-glass-regular flex flex-col justify-between rounded-[24px] p-6">
            <div>
              <div className="flex items-center gap-3">
                <IconBadge>
                  <ShieldCheck className="h-[18px] w-[18px]" />
                </IconBadge>
                <h3 className="text-[16px] font-semibold text-[var(--lf-label)]">
                  {t.managerTitle}
                </h3>
              </div>

              <div className="mt-4 divide-y divide-[var(--lf-hairline)]">
                {t.managerItems.map((item) => (
                  <div key={item.label} className="py-3.5 first:pt-1 last:pb-1">
                    <div className="text-[14.5px] font-semibold text-[var(--lf-label)]">
                      {item.label}
                    </div>
                    <p className="mt-1 text-[13.5px] leading-[1.58] text-[var(--lf-label-secondary)]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div
              className="mt-4 rounded-[16px] bg-[var(--lf-fill-soft)] px-3.5 py-2.5 font-mono text-[11.5px] text-[var(--lf-label-secondary)] tabular-nums"
              dir="ltr"
            >
              sherpa-onnx · Whisper Small · Matcha ZH/EN · Supertonic 3 · Silero VAD
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
