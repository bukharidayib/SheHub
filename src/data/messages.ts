import { Conversation } from '@/types/message'
import { MOCK_USERS, CURRENT_USER } from './users'

export const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv1',
    participants: [CURRENT_USER, MOCK_USERS[0]],
    lastMessage: {
      id: 'm1',
      senderId: MOCK_USERS[0].id,
      content: 'Hi! Yes the serum is still available. Do you want me to send you the details?',
      type: 'text',
      createdAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
      isRead: false,
    },
    unreadCount: 2,
    updatedAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    messages: [
      {
        id: 'm0',
        senderId: CURRENT_USER.id,
        content: 'Hey! I saw your Vitamin C serum post. Is it still available?',
        type: 'text',
        createdAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
        isRead: true,
      },
      {
        id: 'm1',
        senderId: MOCK_USERS[0].id,
        content: 'Hi! Yes the serum is still available. Do you want me to send you the details?',
        type: 'text',
        createdAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
        isRead: false,
      },
    ],
  },
  {
    id: 'conv2',
    participants: [CURRENT_USER, MOCK_USERS[1]],
    lastMessage: {
      id: 'm2',
      senderId: CURRENT_USER.id,
      content: 'That dress is gorgeous! Can I get it in a size M?',
      type: 'text',
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      isRead: true,
    },
    unreadCount: 0,
    updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    messages: [
      {
        id: 'm2',
        senderId: CURRENT_USER.id,
        content: 'That dress is gorgeous! Can I get it in a size M?',
        type: 'text',
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        isRead: true,
      },
      {
        id: 'm3',
        senderId: MOCK_USERS[1].id,
        content: 'Of course! The Adunni dress is available in M. Let me send you the payment details.',
        type: 'text',
        createdAt: new Date(Date.now() - 1.5 * 60 * 60 * 1000).toISOString(),
        isRead: true,
      },
    ],
  },
  {
    id: 'conv3',
    participants: [CURRENT_USER, MOCK_USERS[3]],
    lastMessage: {
      id: 'm4',
      senderId: MOCK_USERS[3].id,
      content: 'Booking confirmed for Saturday! Looking forward to capturing your moments 📸',
      type: 'text',
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      isRead: true,
    },
    unreadCount: 0,
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    messages: [
      {
        id: 'm4',
        senderId: MOCK_USERS[3].id,
        content: 'Booking confirmed for Saturday! Looking forward to capturing your moments 📸',
        type: 'text',
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        isRead: true,
      },
    ],
  },
  {
    id: 'conv4',
    participants: [CURRENT_USER, MOCK_USERS[6]],
    lastMessage: {
      id: 'm5',
      senderId: MOCK_USERS[6].id,
      content: 'I sent you the brand strategy workbook. Let me know if you have questions!',
      type: 'text',
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      isRead: true,
    },
    unreadCount: 0,
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    messages: [
      {
        id: 'm5',
        senderId: MOCK_USERS[6].id,
        content: 'I sent you the brand strategy workbook. Let me know if you have questions!',
        type: 'text',
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        isRead: true,
      },
    ],
  },
]
