'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal, Send } from 'lucide-react'
import { Post } from '@/types/post'
import { UserAvatar } from '@/components/shared/UserAvatar'
import { VerifiedBadge } from '@/components/shared/VerifiedBadge'
import { GlassCard } from '@/components/shared/GlassCard'
import { useFeedStore } from '@/store/useFeedStore'
import { formatRelativeDate, formatNumber } from '@/lib/utils'
import { heartBeat } from '@/lib/animations'
import { cn } from '@/lib/utils'

interface PostCardProps {
  post: Post
}

export function PostCard({ post }: PostCardProps) {
  const { toggleLike, toggleSave } = useFeedStore()
  const [showComments, setShowComments] = useState(false)
  const [comment, setComment] = useState('')
  const [showAllContent, setShowAllContent] = useState(false)

  const isLong = post.content.length > 200
  const displayContent = isLong && !showAllContent ? post.content.slice(0, 200) + '...' : post.content

  return (
    <GlassCard className="overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <Link href={`/profile/${post.author.username}`} className="flex items-center gap-3">
          <UserAvatar user={post.author} size="md" showOnline showVerified />
          <div>
            <div className="flex items-center gap-1">
              <span className="text-sm font-semibold text-foreground">{post.author.displayName}</span>
              {post.author.isVerified && <VerifiedBadge />}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">@{post.author.username}</span>
              <span className="text-xs text-muted-foreground">·</span>
              <span className="text-xs text-muted-foreground">{formatRelativeDate(post.createdAt)}</span>
            </div>
          </div>
        </Link>
        <div className="flex items-center gap-2">
          <button className="rounded-xl bg-rose/10 px-3 py-1 text-xs font-semibold text-rose hover:bg-rose/20 transition">
            Follow
          </button>
          <button className="flex h-8 w-8 items-center justify-center rounded-xl text-muted-foreground hover:bg-muted">
            <MoreHorizontal className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 pb-3">
        <p className="text-sm leading-relaxed text-foreground">
          {displayContent}
          {isLong && (
            <button
              onClick={() => setShowAllContent(!showAllContent)}
              className="ml-1 text-rose font-medium text-xs"
            >
              {showAllContent ? 'less' : 'more'}
            </button>
          )}
        </p>
        {post.tags && (
          <div className="mt-2 flex flex-wrap gap-1">
            {post.tags.map((tag) => (
              <span key={tag} className="text-xs text-rose hover:underline cursor-pointer">
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Images */}
      {post.images && post.images.length > 0 && (
        <div className={cn('grid gap-1', post.images.length > 1 ? 'grid-cols-2' : 'grid-cols-1')}>
          {post.images.slice(0, 4).map((img, i) => (
            <div key={i} className={cn('relative overflow-hidden', post.images!.length === 1 ? 'aspect-video' : 'aspect-square')}>
              <Image src={img} alt="" fill className="object-cover" unoptimized />
              {i === 3 && post.images!.length > 4 && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                  <span className="font-syne text-2xl font-bold text-white">+{post.images!.length - 4}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-4">
          {/* Like */}
          <motion.button
            variants={heartBeat}
            animate={post.isLiked ? 'liked' : 'rest'}
            onClick={() => toggleLike(post.id)}
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-rose transition"
          >
            <Heart className={cn('h-5 w-5 transition', post.isLiked && 'fill-rose text-rose')} />
            <span className={cn('font-medium text-xs', post.isLiked && 'text-rose')}>
              {formatNumber(post.likesCount)}
            </span>
          </motion.button>

          {/* Comment */}
          <button
            onClick={() => setShowComments(!showComments)}
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-plum transition"
          >
            <MessageCircle className="h-5 w-5" />
            <span className="font-medium text-xs">{formatNumber(post.commentsCount)}</span>
          </button>

          {/* Share */}
          <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-gold transition">
            <Share2 className="h-5 w-5" />
            <span className="font-medium text-xs">{formatNumber(post.sharesCount)}</span>
          </button>
        </div>

        {/* Save */}
        <button
          onClick={() => toggleSave(post.id)}
          className="text-muted-foreground hover:text-plum transition"
        >
          <Bookmark className={cn('h-5 w-5', post.isSaved && 'fill-plum text-plum')} />
        </button>
      </div>

      {/* Comments section */}
      <AnimatePresence>
        {showComments && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-border"
          >
            {/* Existing comments */}
            {post.comments?.slice(0, 3).map((c) => (
              <div key={c.id} className="flex gap-2.5 px-4 py-3">
                <UserAvatar user={c.author} size="xs" />
                <div className="rounded-2xl bg-muted px-3 py-2 flex-1">
                  <div className="flex items-center gap-1 mb-0.5">
                    <span className="text-xs font-semibold">{c.author.displayName}</span>
                    {c.author.isVerified && <VerifiedBadge size="sm" />}
                  </div>
                  <p className="text-xs text-foreground">{c.content}</p>
                </div>
              </div>
            ))}

            {/* Add comment */}
            <div className="flex items-center gap-2.5 px-4 py-3 border-t border-border">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="Add a comment..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="h-9 w-full rounded-xl border border-border bg-muted/50 px-4 pr-10 text-xs focus:border-rose/40 focus:bg-white focus:outline-none"
                />
                <button
                  onClick={() => setComment('')}
                  disabled={!comment.trim()}
                  className="absolute right-2 top-1/2 -translate-y-1/2 disabled:opacity-30"
                >
                  <Send className="h-4 w-4 text-rose" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  )
}
