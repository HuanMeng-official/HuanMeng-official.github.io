import { useState } from 'react'
import { FileCode2, Network } from 'lucide-react'
import { PLATFORMS, type PlatformItem, type ProtocolId } from '../data/content'
import { COPY } from '../data/locales'
import { cn } from '../lib/cn'
import type { Locale } from '../lib/theme'
import { IconBadge, SectionHeader, SegmentedControl } from './GlassPrimitives'
import { GlassHoverGrid } from './aceternity/HoverEffect'

interface PlatformsSectionProps {
  locale: Locale
}

function resolveModelLabel(
  platform: PlatformItem,
  fallback: { userSelected: string; localModel: string; anyModel: string },
): string {
  if (platform.fixedModel) return platform.fixedModel
  if (platform.id === 'lmstudio') return fallback.localModel
  if (platform.id === 'other') return fallback.anyModel
  return fallback.userSelected
}

const NAMED_PLATFORMS = PLATFORMS.filter((item) => item.id !== 'other')
const OTHER_PLATFORM = PLATFORMS.find((item) => item.id === 'other')

export function PlatformsSection({ locale }: PlatformsSectionProps) {
  const t = COPY[locale].platformsSection
  const [protocol, setProtocol] = useState<ProtocolId>('all')

  const options: { id: ProtocolId; label: string }[] = [
    { id: 'all', label: t.allTab },
    { id: 'responses', label: 'Responses API' },
    { id: 'claude', label: 'Claude Messages' },
    { id: 'gemini', label: 'Gemini Interactions' },
    { id: 'completions', label: 'Chat Completions' },
  ]

  // Keep the 12 named platforms in a clean 4x3 rectangle on "All",
  // while placing the 13th OpenAI-compatible card cleanly in the 3-column companion row below.
  const visiblePlatforms =
    protocol === 'all'
      ? NAMED_PLATFORMS
      : PLATFORMS.filter((item) => item.protocol === protocol)

  const otherName = t.platformNames.other ?? 'OpenAI-Compatible'

  return (
    <section id="platforms" className="px-4 py-16 sm:px-6 lg:py-22">
      <div className="mx-auto max-w-6xl">
        <SectionHeader title={t.title} desc={t.desc} />

        <div className="mt-6 flex max-w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <SegmentedControl
            options={options}
            value={protocol}
            onChange={setProtocol}
          />
        </div>

        {protocol !== 'all' && (
          <p className="mt-3.5 text-[13.5px] text-[var(--lf-label-secondary)]">
            {t.protocolDesc[protocol]}
          </p>
        )}

        <GlassHoverGrid
          layoutId="lf-platforms-hover"
          className="mt-5 -mx-1 grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          cardClassName="p-3.5"
          items={visiblePlatforms.map((platform) => {
            const name = t.platformNames[platform.id] ?? platform.id
            const model = resolveModelLabel(platform, t.modelFallback)
            return {
              id: platform.id,
              content: (
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[11px] border border-[var(--lf-hairline)] bg-[var(--lf-fill-soft)] p-2">
                    <img
                      src={platform.icon}
                      alt={name}
                      className={cn(
                        'h-6 w-6 object-contain',
                        platform.invertInDark && 'lf-svg-invert-dark',
                      )}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[14.5px] font-semibold text-[var(--lf-label)]">
                      {name}
                    </div>
                    <div className="mt-0.5 truncate font-mono text-[12px] text-[var(--lf-accent)]">
                      {model}
                    </div>
                    <div className="truncate font-mono text-[11px] text-[var(--lf-label-tertiary)]" dir="ltr">
                      {platform.endpoint}
                    </div>
                  </div>
                </div>
              ),
            }
          })}
        />

        {/* Balanced 3-Column Companion Row (13th Custom Endpoint + System Proxy + Rich Media) */}
        <div className="mt-5 grid items-stretch gap-4 md:grid-cols-3">
          {OTHER_PLATFORM && (
            <div className="lf-glass-regular flex items-start gap-3.5 rounded-[24px] p-5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px] bg-[var(--lf-accent-fill)] p-2">
                <img
                  src={OTHER_PLATFORM.icon}
                  alt={otherName}
                  className="h-5 w-5 object-contain lf-svg-invert-dark"
                />
              </div>
              <div className="min-w-0">
                <h3 className="text-[15.5px] font-semibold text-[var(--lf-label)]">
                  {otherName}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[var(--lf-label-secondary)]">
                  {t.defaultsNote}
                </p>
              </div>
            </div>
          )}

          <div className="lf-glass-regular flex items-start gap-3.5 rounded-[24px] p-5">
            <IconBadge>
              <Network className="h-[18px] w-[18px]" />
            </IconBadge>
            <div className="min-w-0">
              <h3 className="text-[15.5px] font-semibold text-[var(--lf-label)]">
                {t.proxyTitle}
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[var(--lf-label-secondary)]">
                {t.proxyDesc}
              </p>
            </div>
          </div>

          <div className="lf-glass-regular flex items-start gap-3.5 rounded-[24px] p-5">
            <IconBadge>
              <FileCode2 className="h-[18px] w-[18px]" />
            </IconBadge>
            <div className="min-w-0">
              <h3 className="text-[15.5px] font-semibold text-[var(--lf-label)]">
                {t.richMediaTitle}
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[var(--lf-label-secondary)]">
                {t.richMediaDesc}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
