export const REVENUE_DATA = [
  { month: 'Jan', revenue: 145000, orders: 38 },
  { month: 'Feb', revenue: 198000, orders: 52 },
  { month: 'Mar', revenue: 167000, orders: 44 },
  { month: 'Apr', revenue: 245000, orders: 67 },
  { month: 'May', revenue: 312000, orders: 84 },
  { month: 'Jun', revenue: 289000, orders: 76 },
  { month: 'Jul', revenue: 378000, orders: 98 },
  { month: 'Aug', revenue: 425000, orders: 112 },
  { month: 'Sep', revenue: 392000, orders: 104 },
  { month: 'Oct', revenue: 468000, orders: 124 },
  { month: 'Nov', revenue: 512000, orders: 138 },
  { month: 'Dec', revenue: 634000, orders: 168 },
]

export const CATEGORY_DATA = [
  { name: 'Beauty', value: 35, color: '#E85D75' },
  { name: 'Fashion', value: 28, color: '#5B2A4A' },
  { name: 'Services', value: 20, color: '#C8B6FF' },
  { name: 'Food', value: 10, color: '#F4B942' },
  { name: 'Other', value: 7, color: '#6B7280' },
]

export const ENGAGEMENT_DATA = [
  { day: 'Mon', likes: 234, comments: 67, shares: 45 },
  { day: 'Tue', likes: 312, comments: 89, shares: 67 },
  { day: 'Wed', likes: 189, comments: 54, shares: 34 },
  { day: 'Thu', likes: 445, comments: 123, shares: 89 },
  { day: 'Fri', likes: 567, comments: 178, shares: 134 },
  { day: 'Sat', likes: 678, comments: 234, shares: 167 },
  { day: 'Sun', likes: 489, comments: 156, shares: 112 },
]

export const DASHBOARD_STATS = {
  followers: { value: 24500, change: 12.5, trend: 'up' },
  revenue: { value: 634000, change: 23.8, trend: 'up' },
  orders: { value: 168, change: 8.7, trend: 'up' },
  bookings: { value: 34, change: -2.3, trend: 'down' },
  messages: { value: 89, change: 45.2, trend: 'up' },
  engagement: { value: 8.4, change: 3.1, trend: 'up' },
}

export const RECENT_ACTIVITY = [
  {
    id: 'a1',
    type: 'order',
    message: 'New order for Vitamin C Serum (50ml)',
    amount: 8500,
    time: '5 minutes ago',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Customer1',
  },
  {
    id: 'a2',
    type: 'follow',
    message: 'Zara Ibrahim started following you',
    time: '12 minutes ago',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Zara&backgroundColor=ffdfbf',
  },
  {
    id: 'a3',
    type: 'review',
    message: 'New 5-star review on your Glow Serum',
    time: '1 hour ago',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Reviewer1',
  },
  {
    id: 'a4',
    type: 'booking',
    message: 'Booking request for Bridal Makeup — Saturday',
    amount: 45000,
    time: '2 hours ago',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Client1',
  },
  {
    id: 'a5',
    type: 'order',
    message: 'New order for Rose Gold Lip Gloss Set',
    amount: 6500,
    time: '3 hours ago',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Customer2',
  },
  {
    id: 'a6',
    type: 'message',
    message: 'Chioma Adeyemi sent you a message',
    time: '4 hours ago',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Chioma&backgroundColor=c0aede',
  },
]
