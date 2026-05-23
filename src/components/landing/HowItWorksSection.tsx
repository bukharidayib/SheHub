'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { HOW_IT_WORKS_STEPS } from '@/lib/constants'
import { staggerChildren, fadeUp } from '@/lib/animations'

export function HowItWorksSection() {
  return (
    <section className="section-padding bg-gradient-soft">
      <div className="container mx-auto max-w-7xl container-padding">
        <SectionHeading
          badge="How It Works"
          title="Start in "
          highlight="3 simple steps"
          subtitle="Getting started on SheHub is quick and easy. Your business can be live in minutes."
        />

        <motion.div
          variants={staggerChildren}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="relative grid gap-8 md:grid-cols-3"
        >
          {/* Connector line */}
          <div className="absolute left-[16.67%] right-[16.67%] top-10 hidden h-0.5 bg-gradient-brand opacity-20 md:block" />

          {HOW_IT_WORKS_STEPS.map((step, i) => (
            <motion.div key={step.step} variants={fadeUp} className="relative flex flex-col items-center text-center">
              {/* Step number */}
              <div className="relative mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-brand shadow-rose-md">
                <span className="font-syne text-3xl font-extrabold text-white">{step.step}</span>
                {/* Glow ring */}
                <div className="absolute inset-0 animate-ping rounded-3xl bg-rose/30 [animation-iteration-count:1]" />
              </div>

              <h3 className="mb-3 font-syne text-xl font-bold text-foreground">{step.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>

              {/* Arrow between steps */}
              {i < HOW_IT_WORKS_STEPS.length - 1 && (
                <ArrowRight className="mt-4 hidden h-5 w-5 text-rose/40 md:block md:absolute md:top-10 md:-right-4" />
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
