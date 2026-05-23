import {
  LayoutDashboard,
  Rss,
  ShoppingBag,
  Briefcase,
  MessageCircle,
  User,
  Shield,
  Heart,
  Camera,
  Scissors,
  Palette,
  Coffee,
  Home,
  Laptop,
  Shirt,
  Sparkles,
} from 'lucide-react'

export const NAV_LINKS = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/feed', label: 'Feed', icon: Rss },
  { href: '/marketplace', label: 'Marketplace', icon: ShoppingBag },
  { href: '/services', label: 'Services', icon: Briefcase },
  { href: '/messages', label: 'Messages', icon: MessageCircle },
  { href: '/profile/me', label: 'Profile', icon: User },
  { href: '/admin', label: 'Admin', icon: Shield },
]

export const BOTTOM_NAV_LINKS = [
  { href: '/feed', label: 'Feed', icon: Rss },
  { href: '/marketplace', label: 'Shop', icon: ShoppingBag },
  { href: '/dashboard', label: 'Home', icon: LayoutDashboard },
  { href: '/messages', label: 'Chat', icon: MessageCircle },
  { href: '/profile/me', label: 'Profile', icon: User },
]

export const PRODUCT_CATEGORIES = [
  { id: 'all', label: 'All', icon: Sparkles },
  { id: 'fashion', label: 'Fashion', icon: Shirt },
  { id: 'beauty', label: 'Beauty', icon: Sparkles },
  { id: 'food', label: 'Food & Drinks', icon: Coffee },
  { id: 'home', label: 'Home & Living', icon: Home },
  { id: 'digital', label: 'Digital', icon: Laptop },
  { id: 'handmade', label: 'Handmade', icon: Heart },
  { id: 'accessories', label: 'Accessories', icon: Palette },
]

export const SERVICE_CATEGORIES = [
  { id: 'all', label: 'All Services', icon: Sparkles },
  { id: 'beauty', label: 'Beauty & Makeup', icon: Sparkles },
  { id: 'hair', label: 'Hair Styling', icon: Scissors },
  { id: 'photography', label: 'Photography', icon: Camera },
  { id: 'design', label: 'Graphic Design', icon: Palette },
  { id: 'consulting', label: 'Business Consulting', icon: Briefcase },
  { id: 'fitness', label: 'Fitness & Wellness', icon: Heart },
]

export const PLATFORM_STATS = [
  { label: 'Women Entrepreneurs', value: '50,000+' },
  { label: 'Products Listed', value: '200K+' },
  { label: 'Services Booked', value: '1M+' },
  { label: 'Communities', value: '500+' },
]

export const FEATURES = [
  {
    icon: Rss,
    title: 'Social Feed',
    description: 'Share your journey, connect with like-minded women, and grow your community.',
    color: 'rose',
  },
  {
    icon: ShoppingBag,
    title: 'Product Marketplace',
    description: 'List and sell your products to thousands of women across the platform.',
    color: 'plum',
  },
  {
    icon: Briefcase,
    title: 'Service Booking',
    description: 'Offer your professional services and manage bookings seamlessly.',
    color: 'lavender',
  },
  {
    icon: MessageCircle,
    title: 'Private Messaging',
    description: 'Communicate directly with clients and collaborators in a safe space.',
    color: 'gold',
  },
  {
    icon: Heart,
    title: 'Women-Only Space',
    description: 'A verified, safe, and empowering community exclusively for women.',
    color: 'rose',
  },
  {
    icon: Shield,
    title: 'Verified Profiles',
    description: 'All accounts are verified to ensure a trusted, authentic community.',
    color: 'plum',
  },
]

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Create Your Profile',
    description:
      'Sign up, verify your identity, and set up your beautiful profile showcasing who you are and what you offer.',
  },
  {
    step: '02',
    title: 'Showcase Your Work',
    description:
      'List your products, offer services, or simply connect and explore. Your profile is your brand.',
  },
  {
    step: '03',
    title: 'Connect & Grow',
    description:
      'Engage with your community, make sales, book services, and build meaningful connections.',
  },
]
