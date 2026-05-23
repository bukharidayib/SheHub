'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'
import { GradientButton } from '@/components/shared/GradientButton'
import { staggerChildren, fadeUp } from '@/lib/animations'

export function CtaSection() {
  return (
    <section className="section-padding bg-gradient-soft">
      <div className="container mx-auto max-w-4xl container-padding text-center">
        <motion.div
          variants={staggerChildren}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div variants={fadeUp} className="mb-6 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-brand shadow-rose-md">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="font-syne text-3xl font-extrabold leading-tight text-foreground md:text-4xl lg:text-5xl"
          >
            Ready to{' '}
            <span className="gradient-text">grow your business</span>
            <br />
            with SheHub?
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-xl text-base text-muted-foreground md:text-lg"
          >
            Join 50,000+ women entrepreneurs who are connecting, selling, and growing on SheHub.
            It&apos;s free to get started.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <GradientButton size="xl" icon={<ArrowRight className="h-5 w-5" />}>
              <Link href="/auth/register">Start Selling Today</Link>
            </GradientButton>
            <GradientButton size="xl" variant="outline">
              <Link href="/services">Browse Services</Link>
            </GradientButton>
          </motion.div>

          <motion.p variants={fadeUp} className="mt-4 text-xs text-muted-foreground">
            No credit card required · Free forever plan available
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
