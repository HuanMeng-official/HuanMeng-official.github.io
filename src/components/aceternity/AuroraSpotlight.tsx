import { motion, useReducedMotion } from 'framer-motion'

/**
 * Subtle glacial-blue ambient light wash inspired by Aceternity Spotlight / Aurora.
 * Tuned to LumenFlow's classic blue (#007AFF / #0A84FF) with very low contrast
 * so light mode remains airy porcelain and dark mode remains crisp obsidian.
 */
export function AuroraSpotlight() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px] overflow-hidden"
    >
      <motion.div
        initial={false}
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [-24, 24, -24],
                y: [-10, 14, -10],
                opacity: [0.55, 0.78, 0.55],
              }
        }
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="mx-auto -mt-28 h-[420px] w-[min(92vw,860px)] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at 50% 42%, rgba(0, 122, 255, 0.16) 0%, rgba(56, 189, 248, 0.08) 45%, transparent 72%)',
        }}
      />
    </div>
  )
}

interface TextGenerateEffectProps {
  text: string
  className?: string
}

/**
 * Subtle Aceternity-style streaming text reveal for simulated AI responses.
 */
export function TextGenerateEffect({ text, className }: TextGenerateEffectProps) {
  const prefersReducedMotion = useReducedMotion()

  if (prefersReducedMotion) {
    return <span className={className}>{text}</span>
  }

  // Segment cleanly for both CJK and space-delimited scripts
  const chunks = text.includes(' ')
    ? text.split(' ').map((word, i, arr) => (i < arr.length - 1 ? `${word} ` : word))
    : text.match(/.{1,4}/g) ?? [text]

  return (
    <span className={className}>
      {chunks.map((chunk, idx) => (
        <motion.span
          key={`${idx}-${chunk}`}
          initial={{ opacity: 0, filter: 'blur(3px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          transition={{
            duration: 0.22,
            delay: Math.min(idx * 0.022, 0.55),
            ease: 'easeOut',
          }}
        >
          {chunk}
        </motion.span>
      ))}
    </span>
  )
}
