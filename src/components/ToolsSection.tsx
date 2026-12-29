import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Blocks,
  Globe,
  Monitor,
  ShieldCheck,
  Wrench,
} from 'lucide-react'
import { API_SEARCH_ENGINES, DIRECT_SEARCH_ENGINES } from '../data/content'
import { COPY } from '../data/locales'
import { cn } from '../lib/cn'
import type { Locale } from '../lib/theme'
import { SectionHeader } from './GlassPrimitives'

interface ToolsSectionProps {
  locale: Locale
}

type ToolTabId = 'search' | 'utilities' | 'desktop' | 'mcpSkills'

export function ToolsSection({ locale }: ToolsSectionProps) {
  const t = COPY[locale].toolsSection
  const [tab, setTab] = useState<ToolTabId>('search')

  const navItems: { id: ToolTabId; label: string; icon: typeof Globe }[] = [
    { id: 'search', label: t.tabs.search, icon: Globe },
    { id: 'utilities', label: t.tabs.utilities, icon: Wrench },
    { id: 'desktop', label: t.tabs.desktop, icon: Monitor },
    { id: 'mcpSkills', label: t.tabs.mcpSkills, icon: Blocks },
  ]

  return (
    <section id="tools" className="px-4 py-16 sm:px-6 lg:py-22">
      <div className="mx-auto max-w-6xl">
        <SectionHeader title={t.title} desc={t.desc} />

        {/* Asymmetric Split Inspector (2-layer glass, consistent 24px panels) */}
        <div className="mt-7 grid items-stretch gap-5 lg:grid-cols-[264px_1fr]">
          {/* Left Category Rail */}
          <div className="lf-glass-regular flex flex-col justify-between rounded-[24px] p-3">
            <div className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon
                const active = item.id === tab
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    className={cn(
                      'relative flex w-full items-center gap-3 rounded-[14px] px-3.5 py-2.5 text-start text-[14.5px] font-medium transition-colors cursor-pointer',
                      active
                        ? 'text-[var(--lf-accent)]'
                        : 'text-[var(--lf-label)] hover:bg-[var(--lf-hover)]',
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="lf-tools-category-pill"
                        transition={{ type: 'spring', bounce: 0.16, duration: 0.38 }}
                        className="absolute inset-0 rounded-[14px] bg-[var(--lf-accent-fill)]"
                      />
                    )}
                    <Icon className="relative z-10 h-4 w-4 shrink-0" />
                    <span className="relative z-10">{item.label}</span>
                  </button>
                )
              })}
            </div>

            <div className="mt-4 border-t border-[var(--lf-hairline)] px-2 pt-3.5 pb-1">
              <div className="flex items-center gap-1.5 text-[12.5px] font-semibold text-[var(--lf-label)]">
                <ShieldCheck className="h-4 w-4 text-[var(--lf-green)]" />
                <span>{t.approvalTitle}</span>
              </div>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-[var(--lf-label-secondary)]">
                {t.approvalNote}
              </p>
            </div>
          </div>

          {/* Right Detail Panel */}
          <div className="lf-glass-regular flex flex-col justify-center rounded-[24px] p-6">
            {tab === 'search' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-[15.5px] font-semibold text-[var(--lf-label)]">
                    {t.searchDirect}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {DIRECT_SEARCH_ENGINES.map((engine) => (
                      <span
                        key={engine}
                        className="rounded-full border border-[var(--lf-hairline)] bg-[var(--lf-fill-soft)] px-3.5 py-1.5 text-[13px] font-medium text-[var(--lf-label)]"
                      >
                        {engine}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-[15.5px] font-semibold text-[var(--lf-label)]">
                    {t.searchApi}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {API_SEARCH_ENGINES.map((engine) => (
                      <span
                        key={engine}
                        className="rounded-full border border-[var(--lf-accent-border)] bg-[var(--lf-accent-fill)] px-3.5 py-1.5 text-[13px] font-medium text-[var(--lf-accent)]"
                      >
                        {engine}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="border-t border-[var(--lf-hairline)] pt-4 text-[13.5px] leading-relaxed text-[var(--lf-label-secondary)]">
                  {t.searchFootnote}
                </p>
              </div>
            )}

            {tab === 'utilities' && (
              <div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {t.utilitiesList.map((item) => (
                    <div
                      key={item.name}
                      className="rounded-[16px] bg-[var(--lf-fill-soft)] p-4"
                    >
                      <div className="text-[14.5px] font-semibold text-[var(--lf-label)]">
                        {item.name}
                      </div>
                      <p className="mt-1.5 text-[13px] leading-[1.55] text-[var(--lf-label-secondary)]">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-4 border-t border-[var(--lf-hairline)] pt-3.5 text-[13.5px] text-[var(--lf-label-secondary)]">
                  {t.utilitiesNote}
                </p>
              </div>
            )}

            {tab === 'desktop' && (
              <div className="grid gap-4 md:grid-cols-2">
                {t.desktopCards.map((card) => (
                  <div
                    key={card.title}
                    className="flex flex-col justify-between rounded-[16px] bg-[var(--lf-fill-soft)] p-5"
                  >
                    <div>
                      <h3 className="text-[16px] font-semibold text-[var(--lf-label)]">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-[1.6] text-[var(--lf-label-secondary)]">
                        {card.detail}
                      </p>
                    </div>
                    <div className="mt-4 rounded-xl bg-[var(--lf-surface)]/80 px-3 py-2 font-mono text-[12px] text-[var(--lf-label-secondary)]" dir="ltr">
                      {card.spec}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === 'mcpSkills' && (
              <div className="grid gap-4 md:grid-cols-2">
                {t.mcpCards.map((card) => (
                  <div
                    key={card.title}
                    className="flex flex-col justify-between rounded-[16px] bg-[var(--lf-fill-soft)] p-5"
                  >
                    <div>
                      <h3 className="text-[16px] font-semibold text-[var(--lf-label)]">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-[1.6] text-[var(--lf-label-secondary)]">
                        {card.detail}
                      </p>
                    </div>
                    <div className="mt-4 rounded-xl bg-[var(--lf-accent-fill)] px-3 py-2 text-[12.5px] font-medium text-[var(--lf-accent)]">
                      {card.spec}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
