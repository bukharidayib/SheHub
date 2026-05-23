import { User } from './user'

export interface ServicePackage {
  id: string
  name: string
  price: number
  description: string
  features: string[]
  deliveryDays?: number
}

export interface ServiceReview {
  id: string
  author: User
  rating: number
  comment: string
  createdAt: string
}

export interface Service {
  id: string
  provider: User
  title: string
  description: string
  category: string
  images: string[]
  rating: number
  reviewsCount: number
  packages: ServicePackage[]
  tags: string[]
  availability?: string[]
  location?: string
  isRemote: boolean
  reviews?: ServiceReview[]
  completedBookings?: number
}
