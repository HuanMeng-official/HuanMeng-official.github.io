import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Globe, Menu, Moon, Sun, X } from 'lucide-react'
import { LINKS } from '../data/content'
import { COPY } from '../data/locales'
import { cn } from '../lib/cn'
import { LOCALE_OPTIONS, type Locale, type ThemeMode } from '../lib/theme'
import { GitHubIcon } from './GlassPrimitives'

interface NavbarProps {
  locale: Locale
  onLocaleChange: (locale: Locale) => void
  theme: ThemeMode
  onThemeToggle: () => void
}

export function Navbar({
  locale,
  onLocaleChange,
  theme,
  onThemeToggle,
}: NavbarProps) {
  const t = COPY[locale].nav
  const [langOpen, setLangOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const langMenuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!langOpen) return

    const handlePointerDown = (event: MouseEvent) => {
      if (
        langMenuRef.current &&
        !langMenuRef.current.contains(event.target as Node)
      ) {
        setLangOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLangOpen(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [langOpen])

  const navLinks = [
    { href: '#overview', label: t.overview },
    { href: '#platforms', label: t.platforms },
    { href: '#voice', label: t.voice },
    { href: '#tools', label: t.tools },
    { href: '#ecosystem', label: t.ecosystem },
    { href: '#download', label: t.download },
  ]

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
        {/* Brand Capsule */}
        <a
          href="#overview"
          className="lf-glass-regular flex items-center gap-2.5 rounded-full px-3.5 py-2 transition-transform duration-150 active:scale-[0.98]"
        >
          <img
            src="/brand/logo.png"
            alt="LumenFlow"
            className="h-6 w-6 rounded-md object-cover"
          />
          <span className="text-[15px] font-semibold tracking-tight text-[var(--lf-label)]">
            LumenFlow
          </span>
        </a>

        {/* Center Navigation Capsule (Desktop) */}
        <nav
          aria-label="Primary"
          className="lf-glass-regular hidden items-center gap-1 rounded-full px-2 py-1.5 lg:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-1.5 text-[14px] font-medium text-[var(--lf-label-secondary)] transition-colors hover:bg-[var(--lf-hover)] hover:text-[var(--lf-label)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Utility Capsule */}
        <div ref={langMenuRef} className="relative flex items-center gap-2">
          <div className="lf-glass-regular flex items-center gap-1 rounded-full px-1.5 py-1.5">
            {/* Theme toggle */}
            <button
              type="button"
              onClick={onThemeToggle}
              title={theme === 'dark' ? t.lightMode : t.darkMode}
              aria-label={theme === 'dark' ? t.lightMode : t.darkMode}
              className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--lf-label-secondary)] transition-colors hover:bg-[var(--lf-hover)] hover:text-[var(--lf-label)] cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* Language dropdown trigger (Globe icon only) */}
            <button
              type="button"
              onClick={() => {
                setLangOpen((v) => !v)
                setMobileOpen(false)
              }}
              title={t.languageLabel}
              aria-label={t.languageLabel}
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              className={cn(
                'flex h-8 w-8 items-center justify-center rounded-full transition-colors cursor-pointer',
                langOpen
                  ? 'bg-[var(--lf-accent-fill)] text-[var(--lf-accent)]'
                  : 'text-[var(--lf-label-secondary)] hover:bg-[var(--lf-hover)] hover:text-[var(--lf-label)]',
              )}
            >
              <Globe className="h-4 w-4" />
            </button>

            {/* GitHub link */}
            <a
              href={LINKS.repo}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="hidden h-8 items-center gap-1.5 rounded-full px-2.5 text-[13px] font-medium text-[var(--lf-label)] transition-colors hover:bg-[var(--lf-hover)] sm:flex"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => {
                setMobileOpen((v) => !v)
                setLangOpen(false)
              }}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--lf-label-secondary)] transition-colors hover:bg-[var(--lf-hover)] hover:text-[var(--lf-label)] lg:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>

          {/* 11-Language Dropdown Popover */}
          <AnimatePresence>
            {langOpen && (
              <motion.div
                role="listbox"
                aria-label={t.languageLabel}
                initial={{ opacity: 0, y: -6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.97 }}
                transition={{ duration: 0.15 }}
                className="absolute top-13 end-0 z-50 w-48 max-h-[70vh] overflow-y-auto rounded-[20px] border border-[var(--lf-hairline)] bg-[var(--lf-surface)]/95 p-1.5 shadow-xl backdrop-blur-2xl"
              >
                {LOCALE_OPTIONS.map((option) => {
                  const selected = option.id === locale
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => {
                        onLocaleChange(option.id)
                        setLangOpen(false)
                      }}
                      className={cn(
                        'flex w-full items-center justify-between rounded-[12px] px-3 py-2 text-start text-[13.5px] transition-colors cursor-pointer',
                        selected
                          ? 'bg-[var(--lf-accent-fill)] font-semibold text-[var(--lf-accent)]'
                          : 'font-medium text-[var(--lf-label)] hover:bg-[var(--lf-hover)]',
                      )}
                    >
                      <span>{option.nativeName}</span>
                      {selected && <Check className="h-3.5 w-3.5 shrink-0" />}
                    </button>
                  )
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18 }}
            className="mx-auto mt-2.5 max-w-6xl rounded-[22px] border border-[var(--lf-hairline)] bg-[var(--lf-surface)]/95 p-2 shadow-xl backdrop-blur-2xl lg:hidden"
          >
            <div className="grid grid-cols-2 gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-[15px] font-medium text-[var(--lf-label)] transition-colors hover:bg-[var(--lf-hover)]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={LINKS.repo}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMobileOpen(false)}
                className="col-span-2 mt-1 flex items-center justify-center gap-2 rounded-xl bg-[var(--lf-accent-fill)] px-3.5 py-2.5 text-[15px] font-medium text-[var(--lf-accent)]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
