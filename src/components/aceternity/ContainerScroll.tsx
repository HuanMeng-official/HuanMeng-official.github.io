import type { ReactNode } from 'react'
import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { cn } from '../../lib/cn'

interface ContainerScrollProps {
  children: ReactNode
  className?: string
}

/**
 * Restrained Aceternity-style ContainerScroll perspective reveal.
 * Gently tilts the desktop showcase window flat as the visitor scrolls,
 * and disables 3D transforms automatically when prefers-reduced-motion is set.
 */
export function ContainerScroll({ children, className }: ContainerScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'center center'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.45,
  })

  const rotateX = useTransform(smoothProgress, [0, 1], [10, 0])
  const scale = useTransform(smoothProgress, [0, 1], [0.965, 1])
  const y = useTransform(smoothProgress, [0, 1], [18, 0])

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <div
      ref={containerRef}
      className={cn('relative', className)}
      style={{ perspective: '1400px' }}
    >
      <motion.div
        style={{
          rotateX,
          scale,
          y,
          transformOrigin: '50% 0%',
          transformStyle: 'preserve-3d',
        }}
      >
        {children}
      </motion.div>
    </div>
  )
}
