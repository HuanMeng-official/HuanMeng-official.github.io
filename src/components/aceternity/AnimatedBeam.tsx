import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/cn'

interface AnimatedBeamProps {
  direction?: 'horizontal' | 'vertical'
  bidirectional?: boolean
  className?: string
}

/**
 * Aceternity-inspired animated data flow beam tuned to LumenFlow's clean blue pulse.
 */
export function AnimatedBeam({
  direction = 'vertical',
  bidirectional = false,
  className,
}: AnimatedBeamProps) {
  const prefersReducedMotion = useReducedMotion()

  if (direction === 'horizontal') {
    return (
      <div
        aria-hidden="true"
        className={cn(
          'relative h-[2px] w-full overflow-hidden rounded-full bg-[var(--lf-hairline)]',
          className,
        )}
      >
        {!prefersReducedMotion && (
          <motion.span
            className="absolute inset-y-0 w-16 rounded-full"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, var(--lf-accent) 55%, transparent 100%)',
            }}
            animate={{ x: ['-100%', '280%'] }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        )}
      </div>
    )
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative h-10 w-[2px] overflow-hidden rounded-full bg-[var(--lf-hairline)]',
        className,
      )}
    >
      {!prefersReducedMotion && (
        <>
          <motion.span
            className="absolute inset-x-0 h-5 rounded-full"
            style={{
              background:
                'linear-gradient(180deg, transparent 0%, var(--lf-accent) 55%, transparent 100%)',
            }}
            animate={{ y: ['-100%', '240%'] }}
            transition={{
              duration: 1.9,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          {bidirectional && (
            <motion.span
              className="absolute inset-x-0 h-5 rounded-full opacity-75"
              style={{
                background:
                  'linear-gradient(0deg, transparent 0%, var(--lf-green) 55%, transparent 100%)',
              }}
              animate={{ y: ['240%', '-100%'] }}
              transition={{
                duration: 1.9,
                delay: 0.95,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          )}
        </>
      )}
    </div>
  )
}
