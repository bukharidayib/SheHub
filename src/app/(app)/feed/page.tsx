'use client'

import { motion } from 'framer-motion'
import { PageTransition } from '@/components/shared/PageTransition'
import { StoriesBar } from '@/components/feed/StoriesBar'
import { PostCreator } from '@/components/feed/PostCreator'
import { PostCard } from '@/components/feed/PostCard'
import { FeedSidebar } from '@/components/feed/FeedSidebar'
import { useFeedStore } from '@/store/useFeedStore'
import { CURRENT_USER } from '@/data/users'
import { fadeUp, staggerChildren } from '@/lib/animations'
import type { Post } from '@/types/post'

export default function FeedPage() {
  const { posts, addPost } = useFeedStore()

  const handlePost = (content: string) => {
    const newPost: Post = {
      id: Date.now().toString(),
      author: CURRENT_USER,
      content,
      likesCount: 0,
      commentsCount: 0,
      sharesCount: 0,
      savesCount: 0,
      isLiked: false,
      isSaved: false,
      createdAt: new Date().toISOString(),
    }
    addPost(newPost)
  }

  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
          {/* Main feed */}
          <div className="space-y-4">
            {/* Stories */}
            <div className="glass rounded-2xl p-4">
              <StoriesBar />
            </div>

            {/* Post creator */}
            <PostCreator onPost={handlePost} />

            {/* Posts */}
            <motion.div
              variants={staggerChildren}
              initial="hidden"
              animate="visible"
              className="space-y-4"
            >
              {posts.map((post) => (
                <motion.div key={post.id} variants={fadeUp}>
                  <PostCard post={post} />
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="hidden lg:block">
            <div className="sticky top-20">
              <FeedSidebar />
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
