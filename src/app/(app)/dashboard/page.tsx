'use client'

import { motion } from 'framer-motion'
import {
  Users, ShoppingBag, DollarSign, Calendar, MessageCircle, TrendingUp,
  ArrowUpRight, ArrowDownRight, Star, Package, Briefcase, Rss,
} from 'lucide-react'
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import Image from 'next/image'
import Link from 'next/link'
import { GlassCard } from '@/components/shared/GlassCard'
import { PageTransition } from '@/components/shared/PageTransition'
import { UserAvatar } from '@/components/shared/UserAvatar'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { REVENUE_DATA, CATEGORY_DATA, DASHBOARD_STATS, RECENT_ACTIVITY } from '@/data/analytics'
import { useAuthStore } from '@/store/useAuthStore'
import { formatPrice, formatNumber } from '@/lib/utils'
import { staggerChildren, fadeUp } from '@/lib/animations'
import { cn } from '@/lib/utils'

const STAT_CARDS = [
  {
    key: 'followers',
    label: 'Followers',
    icon: Users,
    color: 'rose',
    format: (v: number) => formatNumber(v),
    href: `/profile/me`,
  },
  {
    key: 'revenue',
    label: 'Total Revenue',
    icon: DollarSign,
    color: 'gold',
    format: (v: number) => formatPrice(v),
    href: '#',
  },
  {
    key: 'orders',
    label: 'Orders',
    icon: ShoppingBag,
    color: 'plum',
    format: (v: number) => v.toString(),
    href: '#',
  },
  {
    key: 'bookings',
    label: 'Bookings',
    icon: Calendar,
    color: 'lavender',
    format: (v: number) => v.toString(),
    href: '#',
  },
  {
    key: 'messages',
    label: 'Messages',
    icon: MessageCircle,
    color: 'rose',
    format: (v: number) => v.toString(),
    href: '/messages',
  },
  {
    key: 'engagement',
    label: 'Engagement Rate',
    icon: TrendingUp,
    color: 'gold',
    format: (v: number) => `${v}%`,
    href: '#',
  },
]

const colorMap: Record<string, string> = {
  rose: 'bg-rose/10 text-rose',
  gold: 'bg-gold/20 text-amber-700',
  plum: 'bg-plum/10 text-plum',
  lavender: 'bg-lavender/30 text-plum',
}

const activityIconMap: Record<string, { icon: typeof ShoppingBag; color: string }> = {
  order: { icon: ShoppingBag, color: 'bg-rose text-white' },
  follow: { icon: Users, color: 'bg-plum text-white' },
  review: { icon: Star, color: 'bg-gold text-white' },
  booking: { icon: Calendar, color: 'bg-lavender text-plum' },
  message: { icon: MessageCircle, color: 'bg-emerald-500 text-white' },
}

const QUICK_ACTIONS = [
  { label: 'Add Product', icon: Package, href: '/marketplace', color: 'bg-rose/10 text-rose' },
  { label: 'Add Service', icon: Briefcase, href: '/services', color: 'bg-plum/10 text-plum' },
  { label: 'Create Post', icon: Rss, href: '/feed', color: 'bg-gold/20 text-amber-700' },
  { label: 'View Messages', icon: MessageCircle, href: '/messages', color: 'bg-lavender/30 text-plum' },
]

export default function DashboardPage() {
  const { user } = useAuthStore()

  return (
    <PageTransition>
      <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
        {/* Welcome banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-brand p-6 text-white"
        >
          <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-8 right-1/3 h-24 w-24 rounded-full bg-plum/30 blur-2xl" />
          <div className="relative flex items-center justify-between">
            <div>
              <p className="text-sm text-white/70">Good morning,</p>
              <h2 className="font-syne text-2xl font-bold">
                {user?.displayName.split(' ')[0]} 🌸
              </h2>
              <p className="mt-1 text-sm text-white/80">Your business is thriving! Here&apos;s your overview.</p>
            </div>
            {user && (
              <div className="hidden sm:block">
                <UserAvatar user={user} size="xl" showOnline />
              </div>
            )}
          </div>
        </motion.div>

        {/* Stats grid */}
        <motion.div
          variants={staggerChildren}
          initial="hidden"
          animate="visible"
          className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-6"
        >
          {STAT_CARDS.map(({ key, label, icon: Icon, color, format, href }) => {
            const stat = DASHBOARD_STATS[key as keyof typeof DASHBOARD_STATS]
            return (
              <motion.div key={key} variants={fadeUp} className="lg:col-span-2 xl:col-span-1">
                <Link href={href}>
                  <GlassCard hover className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className={cn('flex h-9 w-9 items-center justify-center rounded-xl', colorMap[color])}>
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className={cn('flex items-center gap-0.5 text-xs font-semibold', stat.trend === 'up' ? 'text-emerald-600' : 'text-red-500')}>
                        {stat.trend === 'up' ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                        {Math.abs(stat.change)}%
                      </span>
                    </div>
                    <p className="font-syne text-xl font-bold text-foreground">{format(stat.value)}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{label}</p>
                  </GlassCard>
                </Link>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Charts row */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Revenue chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2"
          >
            <GlassCard className="p-5">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="font-syne font-bold text-foreground">Revenue Overview</h3>
                  <p className="text-xs text-muted-foreground">Monthly revenue for 2025</p>
                </div>
                <Badge variant="outline">12 months</Badge>
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={REVENUE_DATA}>
                  <defs>
                    <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#E85D75" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#E85D75" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₦${(v / 1000).toFixed(0)}K`} />
                  <Tooltip formatter={(v) => formatPrice(v as number)} labelStyle={{ fontSize: 12 }} />
                  <Area type="monotone" dataKey="revenue" stroke="#E85D75" strokeWidth={2.5} fill="url(#revenueGradient)" />
                </AreaChart>
              </ResponsiveContainer>
            </GlassCard>
          </motion.div>

          {/* Category pie */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <GlassCard className="p-5 h-full">
              <h3 className="mb-4 font-syne font-bold text-foreground">Sales by Category</h3>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie data={CATEGORY_DATA} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                    {CATEGORY_DATA.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => `${v}%`} />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-3 space-y-2">
                {CATEGORY_DATA.map((c) => (
                  <div key={c.name} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: c.color }} />
                      <span className="text-muted-foreground">{c.name}</span>
                    </div>
                    <span className="font-semibold">{c.value}%</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>

        {/* Bottom row */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Quick actions */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <GlassCard className="p-5">
              <h3 className="mb-4 font-syne font-bold text-foreground">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-3">
                {QUICK_ACTIONS.map(({ label, icon: Icon, href, color }) => (
                  <Link key={label} href={href}>
                    <div className={cn('flex flex-col items-center gap-2 rounded-xl p-4 transition hover:-translate-y-0.5', color, 'hover:shadow-sm')}>
                      <Icon className="h-6 w-6" />
                      <span className="text-xs font-semibold">{label}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Recent activity */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="lg:col-span-2">
            <GlassCard className="p-5">
              <h3 className="mb-4 font-syne font-bold text-foreground">Recent Activity</h3>
              <div className="space-y-3">
                {RECENT_ACTIVITY.map((activity) => {
                  const config = activityIconMap[activity.type] ?? activityIconMap.order
                  const Icon = config.icon
                  return (
                    <div key={activity.id} className="flex items-center gap-3">
                      <div className="relative flex-shrink-0">
                        <Image src={activity.avatar} alt="" width={36} height={36} className="rounded-full" unoptimized />
                        <div className={cn('absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full', config.color)}>
                          <Icon className="h-2.5 w-2.5" />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-foreground line-clamp-1">{activity.message}</p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                      {activity.amount && (
                        <span className="flex-shrink-0 text-sm font-bold text-rose">
                          {formatPrice(activity.amount)}
                        </span>
                      )}
                    </div>
                  )
                })}
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  )
}
