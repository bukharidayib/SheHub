import { User } from './user'

export type ProductBadge = 'new' | 'sale' | 'bestseller' | 'limited'

export interface ProductReview {
  id: string
  author: User
  rating: number
  comment: string
  createdAt: string
}

export interface Product {
  id: string
  seller: User
  name: string
  description: string
  price: number
  originalPrice?: number
  images: string[]
  category: string
  rating: number
  reviewsCount: number
  inStock: boolean
  stockCount?: number
  badge?: ProductBadge
  tags: string[]
  reviews?: ProductReview[]
  variants?: {
    type: string
    options: string[]
  }[]
}
