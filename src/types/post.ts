import { User } from './user'

export interface Comment {
  id: string
  author: User
  content: string
  likesCount: number
  createdAt: string
}

export interface Post {
  id: string
  author: User
  content: string
  images?: string[]
  likesCount: number
  commentsCount: number
  sharesCount: number
  savesCount: number
  isLiked: boolean
  isSaved: boolean
  createdAt: string
  tags?: string[]
  comments?: Comment[]
  type?: 'post' | 'product' | 'service'
}
