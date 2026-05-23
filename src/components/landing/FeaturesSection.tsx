'use client'

import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { GlassCard } from '@/components/shared/GlassCard'
import { FEATURES } from '@/lib/constants'
import { staggerChildren, fadeUp } from '@/lib/animations'
import { cn } from '@/lib/utils'

const colorMap: Record<string, string> = {
  rose: 'bg-rose/10 text-rose',
  plum: 'bg-plum/10 text-plum',
  lavender: 'bg-lavender/30 text-plum',
  gold: 'bg-gold/20 text-amber-700',
}

export function FeaturesSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container mx-auto max-w-7xl container-padding">
        <SectionHeading
          badge="Platform Features"
          title="Everything you need to "
          highlight="thrive"
          subtitle="SheHub is more than a marketplace — it's a complete ecosystem designed to help women entrepreneurs connect, sell, and grow."
        />

        <motion.div
          variants={staggerChildren}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {FEATURES.map((feature) => (
            <motion.div key={feature.title} variants={fadeUp}>
              <GlassCard hover className="h-full p-6">
                <div className={cn('mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl', colorMap[feature.color])}>
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 font-syne text-lg font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
