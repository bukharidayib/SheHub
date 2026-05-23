'use client'

import { create } from 'zustand'
import { Post } from '@/types/post'
import { MOCK_POSTS } from '@/data/posts'

interface FeedState {
  posts: Post[]
  toggleLike: (postId: string) => void
  toggleSave: (postId: string) => void
  addPost: (post: Post) => void
}

export const useFeedStore = create<FeedState>((set) => ({
  posts: MOCK_POSTS,
  toggleLike: (postId) =>
    set((state) => ({
      posts: state.posts.map((p) =>
        p.id === postId
          ? { ...p, isLiked: !p.isLiked, likesCount: p.isLiked ? p.likesCount - 1 : p.likesCount + 1 }
          : p
      ),
    })),
  toggleSave: (postId) =>
    set((state) => ({
      posts: state.posts.map((p) =>
        p.id === postId ? { ...p, isSaved: !p.isSaved } : p
      ),
    })),
  addPost: (post) =>
    set((state) => ({ posts: [post, ...state.posts] })),
}))
