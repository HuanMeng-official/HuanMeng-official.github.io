import type { MouseEvent, ReactNode } from 'react'
import { useState } from 'react'
import { AnimatePresence, motion, useMotionTemplate, useMotionValue } from 'framer-motion'
import { cn } from '../../lib/cn'

interface HoverCardItem {
  readonly id: string
  readonly content: ReactNode
}

interface GlassHoverGridProps {
  items: readonly HoverCardItem[]
  layoutId: string
  className?: string
  cardClassName?: string
}

/**
 * Aceternity CardHoverEffect + subtle optical specular sheen,
 * styled for LumenFlow Liquid Glass surfaces.
 */
export function GlassHoverGrid({
  items,
  layoutId,
  className,
  cardClassName,
}: GlassHoverGridProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  return (
    <div
      className={cn(className)}
      onMouseLeave={() => setHoveredId(null)}
    >
      {items.map((item) => (
        <HoverableGlassCard
          key={item.id}
          hovered={hoveredId === item.id}
          layoutId={layoutId}
          onEnter={() => setHoveredId(item.id)}
          className={cardClassName}
        >
          {item.content}
        </HoverableGlassCard>
      ))}
    </div>
  )
}

interface HoverableGlassCardProps {
  children: ReactNode
  hovered: boolean
  layoutId: string
  onEnter: () => void
  className?: string
}

function HoverableGlassCard({
  children,
  hovered,
  layoutId,
  onEnter,
  className,
}: HoverableGlassCardProps) {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    mouseX.set(event.clientX - rect.left)
    mouseY.set(event.clientY - rect.top)
  }

  const spotlight = useMotionTemplate`radial-gradient(220px circle at ${mouseX}px ${mouseY}px, var(--lf-accent-fill), transparent 72%)`

  return (
    <div
      onMouseEnter={onEnter}
      onMouseMove={handleMouseMove}
      className="relative p-1"
    >
      <AnimatePresence>
        {hovered && (
          <motion.span
            layoutId={layoutId}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="pointer-events-none absolute inset-0 rounded-[20px] border border-[var(--lf-accent-border)] bg-[var(--lf-accent-fill)]"
          />
        )}
      </AnimatePresence>

      <div
        className={cn(
          'lf-glass-regular relative z-10 h-full overflow-hidden rounded-[16px] transition-colors duration-200',
          hovered && 'bg-[var(--lf-surface)]',
          className,
        )}
      >
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            background: spotlight,
            opacity: hovered ? 0.75 : 0,
          }}
        />
        <div className="relative z-10">{children}</div>
      </div>
    </div>
  )
}
