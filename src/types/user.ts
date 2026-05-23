export type UserRole = 'member' | 'seller' | 'provider' | 'admin'

export interface User {
  id: string
  username: string
  displayName: string
  avatar: string
  coverImage?: string
  bio: string
  location: string
  isVerified: boolean
  isOnline: boolean
  followersCount: number
  followingCount: number
  postsCount: number
  role: UserRole
  joinedAt: string
  website?: string
  tags?: string[]
  rating?: number
  reviewsCount?: number
  totalSales?: number
  totalEarnings?: number
}
