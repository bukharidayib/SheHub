'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, X, ChevronLeft, ChevronRight } from 'lucide-react'
import { MOCK_USERS, CURRENT_USER } from '@/data/users'
import { cn } from '@/lib/utils'

const STORIES = [
  { user: CURRENT_USER, isOwn: true, hasStory: false },
  ...MOCK_USERS.map((u) => ({ user: u, isOwn: false, hasStory: true })),
]

export function StoriesBar() {
  const [activeStory, setActiveStory] = useState<number | null>(null)
  const [progress, setProgress] = useState(0)

  const closeStory = () => setActiveStory(null)
  const nextStory = () => {
    if (activeStory !== null && activeStory < STORIES.length - 1) setActiveStory(activeStory + 1)
    else closeStory()
  }
  const prevStory = () => {
    if (activeStory !== null && activeStory > 0) setActiveStory(activeStory - 1)
  }

  return (
    <>
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {STORIES.map((story, i) => (
          <button
            key={story.user.id}
            onClick={() => !story.isOwn && setActiveStory(i)}
            className="flex flex-col items-center gap-1.5 flex-shrink-0"
          >
            <div className={cn(
              'relative h-14 w-14 rounded-full p-0.5',
              story.hasStory
                ? 'bg-gradient-brand'
                : 'bg-muted',
              story.isOwn && 'bg-muted'
            )}>
              <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-white">
                <Image src={story.user.avatar} alt={story.user.displayName} fill className="object-cover" unoptimized />
              </div>
              {story.isOwn && (
                <div className="absolute -bottom-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-rose shadow-rose-sm">
                  <Plus className="h-3 w-3 text-white" />
                </div>
              )}
            </div>
            <span className="text-[10px] font-medium text-muted-foreground max-w-[56px] truncate">
              {story.isOwn ? 'Your story' : story.user.displayName.split(' ')[0]}
            </span>
          </button>
        ))}
      </div>

      {/* Story viewer overlay */}
      <AnimatePresence>
        {activeStory !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
            onClick={closeStory}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative h-[80vh] w-[360px] max-w-[90vw] overflow-hidden rounded-3xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={`https://images.unsplash.com/photo-${1570172619644 + activeStory * 1000}-dfd03ed5d881?w=400&h=700&fit=crop`}
                alt="Story"
                fill
                className="object-cover"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-transparent" />

              {/* Header */}
              <div className="absolute top-0 left-0 right-0 p-4">
                <div className="flex gap-1 mb-3">
                  {STORIES.slice(1).map((_, i) => (
                    <div key={i} className={cn('h-0.5 flex-1 rounded-full', i <= (activeStory - 1) ? 'bg-white' : 'bg-white/30')} />
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Image src={STORIES[activeStory].user.avatar} alt="" width={32} height={32} className="rounded-full border border-white/50" unoptimized />
                    <span className="text-sm font-semibold text-white">{STORIES[activeStory].user.displayName}</span>
                    <span className="text-xs text-white/60">2h ago</span>
                  </div>
                  <button onClick={closeStory} className="text-white">
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Navigation */}
              <button onClick={prevStory} className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/30 p-2 text-white">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button onClick={nextStory} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/30 p-2 text-white">
                <ChevronRight className="h-5 w-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
