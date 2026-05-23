'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Image as ImageIcon, Video, Tag, Smile, Send } from 'lucide-react'
import { useAuthStore } from '@/store/useAuthStore'
import { UserAvatar } from '@/components/shared/UserAvatar'
import { GlassCard } from '@/components/shared/GlassCard'

interface PostCreatorProps {
  onPost?: (content: string) => void
}

export function PostCreator({ onPost }: PostCreatorProps) {
  const { user } = useAuthStore()
  const [content, setContent] = useState('')
  const [focused, setFocused] = useState(false)

  const handleSubmit = () => {
    if (!content.trim()) return
    onPost?.(content)
    setContent('')
    setFocused(false)
  }

  if (!user) return null

  return (
    <GlassCard className="p-4">
      <div className="flex gap-3">
        <UserAvatar user={user} size="md" />
        <div className="flex-1">
          <textarea
            placeholder="Share something with your community... ✨"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onFocus={() => setFocused(true)}
            rows={focused ? 3 : 1}
            className="w-full resize-none bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />

          <AnimatePresence>
            {focused && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-3 flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  {[
                    { icon: ImageIcon, label: 'Photo', color: 'hover:text-rose' },
                    { icon: Video, label: 'Video', color: 'hover:text-plum' },
                    { icon: Tag, label: 'Tag', color: 'hover:text-gold' },
                    { icon: Smile, label: 'Emoji', color: 'hover:text-lavender' },
                  ].map(({ icon: Icon, label, color }) => (
                    <button
                      key={label}
                      className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs text-muted-foreground transition ${color} hover:bg-muted`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">{label}</span>
                    </button>
                  ))}
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={!content.trim()}
                  className="flex items-center gap-2 rounded-xl bg-gradient-brand px-4 py-1.5 text-xs font-semibold text-white shadow-rose-sm transition hover:shadow-rose-md disabled:opacity-50"
                >
                  <Send className="h-3.5 w-3.5" />
                  Post
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </GlassCard>
  )
}
