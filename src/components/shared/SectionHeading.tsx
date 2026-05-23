'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { fadeUp, staggerChildren } from '@/lib/animations'

interface SectionHeadingProps {
  badge?: string
  title: string
  highlight?: string
  subtitle?: string
  centered?: boolean
  className?: string
}

export function SectionHeading({
  badge,
  title,
  highlight,
  subtitle,
  centered = true,
  className,
}: SectionHeadingProps) {
  const titleParts = highlight ? title.split(highlight) : [title]

  return (
    <motion.div
      variants={staggerChildren}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      className={cn('mb-12', centered && 'text-center', className)}
    >
      {badge && (
        <motion.div variants={fadeUp} className={cn('mb-4', centered && 'flex justify-center')}>
          <span className="inline-flex items-center gap-2 rounded-full bg-rose/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-rose">
            <span className="h-1.5 w-1.5 rounded-full bg-rose" />
            {badge}
          </span>
        </motion.div>
      )}
      <motion.h2
        variants={fadeUp}
        className="font-syne text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl"
      >
        {highlight ? (
          <>
            {titleParts[0]}
            <span className="gradient-text">{highlight}</span>
            {titleParts[1]}
          </>
        ) : (
          title
        )}
      </motion.h2>
      {subtitle && (
        <motion.p
          variants={fadeUp}
          className={cn(
            'mt-4 text-base text-muted-foreground md:text-lg',
            centered && 'mx-auto max-w-2xl'
          )}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  )
}
