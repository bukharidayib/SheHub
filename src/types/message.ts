import { User } from './user'

export type MessageType = 'text' | 'image' | 'voice' | 'product'

export interface Message {
  id: string
  senderId: string
  content: string
  type: MessageType
  imageUrl?: string
  createdAt: string
  isRead: boolean
}

export interface Conversation {
  id: string
  participants: User[]
  lastMessage: Message
  unreadCount: number
  updatedAt: string
  messages?: Message[]
}
