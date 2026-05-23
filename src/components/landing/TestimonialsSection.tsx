'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { GlassCard } from '@/components/shared/GlassCard'
import { UserAvatar } from '@/components/shared/UserAvatar'
import { MOCK_USERS } from '@/data/users'

const TESTIMONIALS = [
  {
    id: '1',
    user: MOCK_USERS[0],
    text: 'SheHub completely transformed my beauty business. In 6 months I went from struggling to find clients to being fully booked 3 months in advance. This platform is a game-changer for women entrepreneurs!',
    rating: 5,
    result: '300% revenue growth',
  },
  {
    id: '2',
    user: MOCK_USERS[1],
    text: "I've tried so many platforms but SheHub feels different. It's safe, the community is supportive, and the tools actually work for fashion sellers. My sales doubled in the first 3 months.",
    rating: 5,
    result: '2x sales in 90 days',
  },
  {
    id: '3',
    user: MOCK_USERS[3],
    text: "The booking system is seamless and my clients love how professional everything looks. I've expanded my photography business to 3 cities because of connections made on SheHub.",
    rating: 5,
    result: 'Expanded to 3 cities',
  },
  {
    id: '4',
    user: MOCK_USERS[6],
    text: "As a digital marketer, I was skeptical at first. But the engagement rate on SheHub is unlike any other platform. My consulting business has grown 400% since joining.",
    rating: 5,
    result: '400% business growth',
  },
]

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((c) => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  const next = () => setCurrent((c) => (c + 1) % TESTIMONIALS.length)

  return (
    <section className="section-padding bg-gradient-to-br from-plum to-plum-dark overflow-hidden relative">
      {/* Decorative elements */}
      <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-rose/10 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-lavender/10 blur-3xl" />

      <div className="container mx-auto max-w-7xl container-padding relative z-10">
        <SectionHeading
          badge="Testimonials"
          title="Women who "
          highlight="love SheHub"
          subtitle="Don't take our word for it — hear from the amazing women growing their businesses on our platform."
        />

        {/* Main testimonial card */}
        <div className="relative mx-auto max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
            >
              <GlassCard className="p-8 md:p-10">
                <Quote className="mb-4 h-10 w-10 text-rose/50" />
                <p className="mb-6 text-base leading-relaxed text-foreground/90 md:text-lg">
                  &ldquo;{TESTIMONIALS[current].text}&rdquo;
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <UserAvatar user={TESTIMONIALS[current].user} size="lg" showVerified />
                    <div>
                      <p className="font-syne font-bold text-foreground">
                        {TESTIMONIALS[current].user.displayName}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        @{TESTIMONIALS[current].user.username}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="mb-1 flex gap-0.5">
                      {Array.from({ length: TESTIMONIALS[current].rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                      ))}
                    </div>
                    <span className="rounded-full bg-rose/10 px-3 py-1 text-xs font-bold text-rose">
                      {TESTIMONIALS[current].result}
                    </span>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white transition hover:bg-white/30"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === current ? 'w-8 bg-rose' : 'w-2 bg-white/30'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white transition hover:bg-white/30"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Thumbnails */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 flex items-center justify-center gap-4"
        >
          {TESTIMONIALS.map((t, i) => (
            <button
              key={t.id}
              onClick={() => setCurrent(i)}
              className={`transition-all ${i === current ? 'scale-110 ring-2 ring-rose ring-offset-2 ring-offset-plum' : 'opacity-60 hover:opacity-80'} rounded-full`}
            >
              <UserAvatar user={t.user} size="sm" />
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
