import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { Check, Copy, RotateCcw } from 'lucide-react'
import { APP_META, type OsPlatformId } from '../../data/content'

interface BuildTerminalProps {
  osId: OsPlatformId
  osLabel: string
  buildCmd: string
  copyLabel: string
  copiedLabel: string
  onCopy: () => void
  copied: boolean
}

interface BuildScriptProfile {
  readonly shellTitle: string
  readonly prompt: string
  readonly menuLines: readonly string[]
  readonly selectPrompt: string
  readonly selectionInput: string
  readonly buildLines: readonly { kind: 'info' | 'success'; text: string }[]
}

const UNIX_MENU = [
  'Select the platform to build:',
  '1) Linux  2) macOS  3) iOS (Unsigned .ipa)  4) iOS (Signed .ipa)  5) Android',
] as const

const VER = APP_META.version
const DATE_SAMPLE = '2026-12-30'

const BUILD_PROFILES: Record<OsPlatformId, BuildScriptProfile> = {
  windows: {
    shellTitle: 'pwsh — LumenFlow',
    prompt: 'PS>',
    menuLines: [
      'Build Target',
      'Select the platform to build:',
      '[W] Windows  [A] Android  [?] Help (default is "W"):',
    ],
    selectPrompt: '',
    selectionInput: 'W',
    buildLines: [
      {
        kind: 'info',
        text: `Building Windows (release), APP_VERSION=${VER}, BUILD_DATE=${DATE_SAMPLE}`,
      },
      {
        kind: 'info',
        text: `flutter build windows --release --dart-define=APP_VERSION=${VER} ...`,
      },
      {
        kind: 'success',
        text: 'Built build\\windows\\x64\\runner\\Release\\lumen_flow.exe',
      },
    ],
  },
  macos: {
    shellTitle: 'zsh — LumenFlow',
    prompt: '$',
    menuLines: UNIX_MENU,
    selectPrompt: 'Select: ',
    selectionInput: '2',
    buildLines: [
      {
        kind: 'info',
        text: `Building macOS (release), APP_VERSION=${VER}, BUILD_DATE=${DATE_SAMPLE}`,
      },
      { kind: 'info', text: 'Packaging macOS DMG → Generating SHA-1 checksum' },
      {
        kind: 'success',
        text: 'Built: build/macos/Build/Products/Release/app-universal-release.dmg',
      },
    ],
  },
  linux: {
    shellTitle: 'bash — LumenFlow',
    prompt: '$',
    menuLines: UNIX_MENU,
    selectPrompt: 'Select: ',
    selectionInput: '1',
    buildLines: [
      {
        kind: 'info',
        text: `Building Linux (release), APP_VERSION=${VER}, BUILD_DATE=${DATE_SAMPLE}`,
      },
      {
        kind: 'info',
        text: `flutter build linux --release --dart-define=APP_VERSION=${VER} ...`,
      },
      {
        kind: 'success',
        text: 'Built build/linux/x64/release/bundle/lumen_flow',
      },
    ],
  },
  android: {
    shellTitle: 'bash — LumenFlow',
    prompt: '$',
    menuLines: UNIX_MENU,
    selectPrompt: 'Select: ',
    selectionInput: '5',
    buildLines: [
      {
        kind: 'info',
        text: `Building Android universal APK (release), APP_VERSION=${VER}, BUILD_DATE=${DATE_SAMPLE}`,
      },
      {
        kind: 'info',
        text: `Building Android split APKs (release), APP_VERSION=${VER}, BUILD_DATE=${DATE_SAMPLE}`,
      },
      {
        kind: 'success',
        text: 'Built build/app/outputs/flutter-apk/app-universal-release.apk (+ split ABIs)',
      },
    ],
  },
  ios: {
    shellTitle: 'zsh — LumenFlow',
    prompt: '$',
    menuLines: UNIX_MENU,
    selectPrompt: 'Select: ',
    selectionInput: '3',
    buildLines: [
      {
        kind: 'info',
        text: `Building iOS (release, no codesign), APP_VERSION=${VER}, BUILD_DATE=${DATE_SAMPLE}`,
      },
      { kind: 'info', text: 'Packaging unsigned iOS IPA → Generating SHA-1 checksum' },
      {
        kind: 'success',
        text: 'Built: build/ios/ipa/app-arm64-release.ipa',
      },
    ],
  },
}

export function BuildTerminal({
  osId,
  osLabel,
  buildCmd,
  copyLabel,
  copiedLabel,
  onCopy,
  copied,
}: BuildTerminalProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.35 })
  const [replayKey, setReplayKey] = useState(0)
  const profile = BUILD_PROFILES[osId]

  return (
    <div
      ref={containerRef}
      dir="ltr"
      className="flex flex-1 flex-col overflow-hidden rounded-[16px] border border-[var(--lf-hairline)] bg-[var(--lf-surface)] text-[var(--lf-label)] shadow-xs transition-colors duration-200"
    >
      {/* Adaptive Light / Dark macOS Terminal Chrome */}
      <div className="flex items-center justify-between border-b border-[var(--lf-hairline)] bg-[var(--lf-grouped)] px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/90" />
          <span className="ml-2 font-mono text-[11.5px] text-[var(--lf-label-secondary)]">
            {profile.shellTitle}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setReplayKey((k) => k + 1)}
            title={`Replay ${osLabel} build`}
            aria-label={`Replay ${osLabel} build`}
            className="flex h-6 w-6 items-center justify-center rounded-md text-[var(--lf-label-secondary)] transition-colors hover:bg-[var(--lf-hover)] hover:text-[var(--lf-label)] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onCopy}
            className="inline-flex items-center gap-1 rounded-md border border-[var(--lf-hairline)] bg-[var(--lf-surface)] px-2 py-1 font-sans text-[11.5px] font-medium text-[var(--lf-label)] transition-colors hover:bg-[var(--lf-hover)] cursor-pointer"
          >
            {copied ? (
              <Check className="h-3 w-3 text-[var(--lf-green)]" />
            ) : (
              <Copy className="h-3 w-3 text-[var(--lf-label-secondary)]" />
            )}
            <span>{copied ? copiedLabel : copyLabel}</span>
          </button>
        </div>
      </div>

      {/* Keyed inner stream so switching OS or clicking replay starts cleanly */}
      <TerminalOutputStream
        key={`${osId}-${replayKey}`}
        profile={profile}
        buildCmd={buildCmd}
        active={isInView || replayKey > 0}
      />
    </div>
  )
}

interface TerminalOutputStreamProps {
  profile: BuildScriptProfile
  buildCmd: string
  active: boolean
}

function TerminalOutputStream({
  profile,
  buildCmd,
  active,
}: TerminalOutputStreamProps) {
  const prefersReducedMotion = useReducedMotion()
  const [typedCmd, setTypedCmd] = useState('')
  const [typedChoice, setTypedChoice] = useState('')
  const [stage, setStage] = useState(0)

  useEffect(() => {
    if (!active || prefersReducedMotion) return

    let cancelled = false
    const timers: number[] = []

    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        const id = window.setTimeout(() => {
          if (!cancelled) resolve()
        }, ms)
        timers.push(id)
      })

    const runSequence = async () => {
      await wait(120)
      for (let i = 1; i <= buildCmd.length; i++) {
        if (cancelled) return
        setTypedCmd(buildCmd.slice(0, i))
        await wait(32)
      }

      // Show interactive platform selection menu
      await wait(200)
      if (cancelled) return
      setStage(1)

      // Type the user's choice ("W" or "1".."5")
      await wait(320)
      if (cancelled) return
      setTypedChoice(profile.selectionInput)

      // Stream the real build script output steps
      await wait(260)
      if (cancelled) return
      setStage(2)

      await wait(340)
      if (cancelled) return
      setStage(3)

      await wait(340)
      if (cancelled) return
      setStage(4)

      await wait(240)
      if (cancelled) return
      setStage(5)
    }

    void runSequence()

    return () => {
      cancelled = true
      for (const id of timers) {
        window.clearTimeout(id)
      }
    }
  }, [active, buildCmd, prefersReducedMotion, profile.selectionInput])

  const shownCmd = prefersReducedMotion ? buildCmd : typedCmd
  const shownChoice = prefersReducedMotion ? profile.selectionInput : typedChoice
  const shownStage = prefersReducedMotion ? 5 : stage

  const cursorOnCmd =
    !prefersReducedMotion && shownStage === 0 && shownCmd.length < buildCmd.length
  const cursorOnChoice =
    !prefersReducedMotion && shownStage === 1 && shownChoice.length === 0

  return (
    <div className="min-h-[196px] flex-1 space-y-1.5 p-4 font-mono text-[12px] leading-[1.6]">
      {/* Step 1: Launch build script */}
      <div className="flex items-center gap-2">
        <span className="select-none font-semibold text-[var(--lf-accent)]">
          {profile.prompt}
        </span>
        <span className="font-medium text-[var(--lf-label)]">
          {shownCmd}
          {cursorOnCmd && (
            <span className="ml-0.5 inline-block h-3.5 w-1.5 animate-pulse bg-[var(--lf-accent)] align-middle" />
          )}
        </span>
      </div>

      {/* Step 2: Interactive target prompt matching build.ps1 / build.sh */}
      {shownStage >= 1 && (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 3 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16 }}
          className="space-y-0.5 pl-1 text-[var(--lf-label-secondary)]"
        >
          {profile.menuLines.map((line, index) => {
            const isLastWindowsPrompt =
              profile.selectPrompt === '' && index === profile.menuLines.length - 1
            return (
              <div key={line} className="break-words">
                <span>{line}</span>
                {isLastWindowsPrompt && (
                  <span className="ml-1.5 font-semibold text-[var(--lf-accent)]">
                    {shownChoice}
                    {cursorOnChoice && (
                      <span className="inline-block h-3.5 w-1.5 animate-pulse bg-[var(--lf-accent)] align-middle" />
                    )}
                  </span>
                )}
              </div>
            )
          })}

          {profile.selectPrompt !== '' && (
            <div>
              <span>{profile.selectPrompt}</span>
              <span className="font-semibold text-[var(--lf-accent)]">
                {shownChoice}
                {cursorOnChoice && (
                  <span className="inline-block h-3.5 w-1.5 animate-pulse bg-[var(--lf-accent)] align-middle" />
                )}
              </span>
            </div>
          )}
        </motion.div>
      )}

      {/* Step 3..5: Real script log lines */}
      {profile.buildLines.map((line, idx) => {
        const requiredStage = idx + 2
        if (shownStage < requiredStage) return null
        return (
          <motion.div
            key={line.text}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18 }}
            className={
              line.kind === 'success'
                ? 'break-all pl-1 font-medium text-[var(--lf-green)]'
                : 'break-all pl-1 text-[var(--lf-label-secondary)]'
            }
          >
            {line.kind === 'success' ? `✓ ${line.text}` : line.text}
          </motion.div>
        )
      })}

      {/* Ready prompt */}
      {shownStage >= 5 && (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center gap-2 pt-0.5 text-[var(--lf-label-tertiary)]"
        >
          <span className="select-none font-semibold text-[var(--lf-accent)]">
            {profile.prompt}
          </span>
          <span className="inline-block h-3.5 w-1.5 animate-pulse bg-[var(--lf-label-tertiary)]" />
        </motion.div>
      )}
    </div>
  )
}
