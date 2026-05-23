'use client'

import * as React from 'react'
import { motion, HTMLMotionProps } from 'framer-motion'
import { cn } from '@/lib/utils'

interface GlassCardProps extends HTMLMotionProps<'div'> {
  gradient?: boolean
  hover?: boolean
  children: React.ReactNode
}

export function GlassCard({ gradient = false, hover = false, className, children, ...props }: GlassCardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, transition: { duration: 0.2, ease: 'easeOut' } } : undefined}
      className={cn(
        'glass rounded-2xl',
        gradient && 'gradient-border',
        hover && 'cursor-pointer',
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  )
}
