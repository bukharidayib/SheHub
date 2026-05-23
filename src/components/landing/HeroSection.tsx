'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Star, ShoppingBag, Users, Briefcase } from 'lucide-react'
import { GradientButton } from '@/components/shared/GradientButton'
import { staggerChildren, fadeUp, slideInRight, scaleIn } from '@/lib/animations'
import { PLATFORM_STATS } from '@/lib/constants'
import { formatNumber } from '@/lib/utils'

const FLOATING_CARDS = [
  {
    id: 1,
    icon: ShoppingBag,
    label: 'New Order',
    sub: 'Ankara Wrap Dress',
    amount: '₦35,000',
    color: 'bg-rose',
    pos: 'top-8 left-0 md:-left-8',
  },
  {
    id: 2,
    icon: Star,
    label: '5-Star Review',
    sub: '"Absolutely stunning work!"',
    color: 'bg-gold',
    pos: 'bottom-16 left-0 md:-left-12',
  },
  {
    id: 3,
    icon: Users,
    label: '+1,240 Followers',
    sub: 'This month',
    color: 'bg-plum',
    pos: 'top-20 right-0 md:-right-8',
  },
  {
    id: 4,
    icon: Briefcase,
    label: 'Booking Confirmed',
    sub: 'Bridal Makeup — Sat',
    color: 'bg-lavender',
    pos: 'bottom-8 right-0 md:-right-12',
  },
]

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-hero pb-16 pt-28 md:pb-24 md:pt-32">
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-rose/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 right-1/4 h-96 w-96 rounded-full bg-lavender/20 blur-3xl" />
      <div className="pointer-events-none absolute left-0 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-plum/5 blur-3xl" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left — Copy */}
          <motion.div
            variants={staggerChildren}
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left"
          >
            <motion.div variants={fadeUp} className="mb-6 inline-flex items-center gap-2 rounded-full bg-rose/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-rose">
              <span className="h-1.5 w-1.5 animate-pulse-rose rounded-full bg-rose" />
              Women-Only Platform
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="font-syne text-4xl font-extrabold leading-tight tracking-tight text-foreground md:text-5xl xl:text-6xl"
            >
              Connect.{' '}
              <span className="gradient-text">Sell.</span>{' '}
              <br className="hidden sm:block" />
              Grow —{' '}
              <span className="gradient-text">Together.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg lg:max-w-lg"
            >
              SheHub is the premium social commerce platform built exclusively for women entrepreneurs.
              Showcase your products, offer services, and build your community in a safe, empowering space.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <GradientButton size="xl" icon={<ArrowRight className="h-5 w-5" />}>
                <Link href="/auth/register">Join SheHub Free</Link>
              </GradientButton>
              <GradientButton size="xl" variant="outline">
                <Link href="/feed">Explore Community</Link>
              </GradientButton>
            </motion.div>

            {/* Stats row */}
            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-wrap items-center justify-center gap-6 lg:justify-start"
            >
              {PLATFORM_STATS.map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <p className="font-syne text-2xl font-bold gradient-text">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — Hero image with floating cards */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            animate="visible"
            className="relative mx-auto max-w-md lg:max-w-none"
          >
            <div className="relative mx-8 md:mx-12">
              {/* Main image */}
              <motion.div
                className="relative overflow-hidden rounded-3xl shadow-glass-lg"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="aspect-[4/5] w-full bg-gradient-to-br from-rose/20 via-lavender/20 to-plum/10 relative">
                  <Image
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=750&fit=crop&crop=top"
                    alt="Women entrepreneur"
                    fill
                    className="object-cover"
                    unoptimized
                    priority
                  />
                  {/* Gradient overlay at bottom */}
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-plum/40 to-transparent" />
                </div>
              </motion.div>

              {/* Floating notification cards */}
              {FLOATING_CARDS.map((card, i) => (
                <motion.div
                  key={card.id}
                  className={`absolute ${card.pos} z-10`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + i * 0.15, duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                >
                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{
                      duration: 3 + i,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: i * 0.5,
                    }}
                    className="glass flex items-center gap-3 rounded-2xl px-4 py-3 shadow-glass min-w-[160px]"
                  >
                    <div className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl ${card.color}`}>
                      <card.icon className="h-4 w-4 text-white" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-foreground">{card.label}</p>
                      <p className="truncate text-[10px] text-muted-foreground">{card.sub}</p>
                      {card.amount && <p className="text-xs font-bold text-rose">{card.amount}</p>}
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
