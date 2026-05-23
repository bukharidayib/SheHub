'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Users, ShoppingBag, AlertTriangle, CheckCircle, XCircle, Search, Filter, BarChart3, TrendingUp, Shield, Eye } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'
import Image from 'next/image'
import { PageTransition } from '@/components/shared/PageTransition'
import { GlassCard } from '@/components/shared/GlassCard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { MOCK_USERS } from '@/data/users'
import { REVENUE_DATA, ENGAGEMENT_DATA } from '@/data/analytics'
import { formatNumber, formatPrice } from '@/lib/utils'
import { staggerChildren, fadeUp } from '@/lib/animations'
import { cn } from '@/lib/utils'

const ADMIN_STATS = [
  { label: 'Total Users', value: 50842, change: '+1,240 this week', icon: Users, color: 'rose' },
  { label: 'Active Listings', value: 198320, change: '+4,821 this week', icon: ShoppingBag, color: 'plum' },
  { label: 'Pending Reviews', value: 23, change: '8 urgent', icon: AlertTriangle, color: 'gold' },
  { label: 'Reports', value: 7, change: '3 resolved today', icon: Shield, color: 'lavender' },
]

const colorMap: Record<string, string> = {
  rose: 'bg-rose/10 text-rose',
  plum: 'bg-plum/10 text-plum',
  gold: 'bg-gold/20 text-amber-700',
  lavender: 'bg-lavender/30 text-plum',
}

const MODERATION_QUEUE = [
  { id: '1', type: 'Report', content: 'Spam/misleading product listing', user: MOCK_USERS[2], severity: 'high', time: '10 min ago' },
  { id: '2', type: 'Review', content: 'New seller verification request', user: MOCK_USERS[4], severity: 'medium', time: '25 min ago' },
  { id: '3', type: 'Appeal', content: 'Account restriction appeal', user: MOCK_USERS[6], severity: 'low', time: '1 hr ago' },
  { id: '4', type: 'Report', content: 'Inappropriate profile content', user: MOCK_USERS[3], severity: 'high', time: '2 hr ago' },
]

const severityColors: Record<string, string> = {
  high: 'bg-red-100 text-red-700',
  medium: 'bg-gold/20 text-amber-700',
  low: 'bg-emerald-100 text-emerald-700',
}

export default function AdminPage() {
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')

  const filteredUsers = MOCK_USERS.filter((u) => {
    const matchSearch = !search || u.displayName.toLowerCase().includes(search.toLowerCase()) || u.username.toLowerCase().includes(search.toLowerCase())
    const matchRole = roleFilter === 'all' || u.role === roleFilter
    return matchSearch && matchRole
  })

  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-syne text-2xl font-bold">Admin Portal</h1>
            <p className="text-sm text-muted-foreground">Platform management & moderation</p>
          </div>
          <Badge variant="destructive" className="flex items-center gap-1.5">
            <Shield className="h-3 w-3" /> Admin Access
          </Badge>
        </div>

        {/* Stats */}
        <motion.div
          variants={staggerChildren}
          initial="hidden"
          animate="visible"
          className="grid gap-4 grid-cols-2 lg:grid-cols-4"
        >
          {ADMIN_STATS.map((stat) => (
            <motion.div key={stat.label} variants={fadeUp}>
              <GlassCard className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className={cn('flex h-10 w-10 items-center justify-center rounded-xl', colorMap[stat.color])}>
                    <stat.icon className="h-5 w-5" />
                  </div>
                </div>
                <p className="font-syne text-2xl font-bold">{formatNumber(stat.value)}</p>
                <p className="text-xs font-medium text-foreground">{stat.label}</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">{stat.change}</p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Main tabs */}
        <Tabs defaultValue="users">
          <TabsList className="w-full sm:w-auto">
            <TabsTrigger value="users"><Users className="mr-1.5 h-4 w-4" />Users</TabsTrigger>
            <TabsTrigger value="analytics"><BarChart3 className="mr-1.5 h-4 w-4" />Analytics</TabsTrigger>
            <TabsTrigger value="moderation"><AlertTriangle className="mr-1.5 h-4 w-4" />Moderation</TabsTrigger>
          </TabsList>

          {/* Users tab */}
          <TabsContent value="users" className="mt-4">
            <GlassCard className="overflow-hidden">
              <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between border-b border-border">
                <h3 className="font-syne font-bold">User Management</h3>
                <div className="flex gap-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Search users..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="h-9 w-48 rounded-xl border border-border bg-muted/50 pl-9 pr-4 text-sm focus:border-rose/40 focus:outline-none"
                    />
                  </div>
                  <select
                    value={roleFilter}
                    onChange={(e) => setRoleFilter(e.target.value)}
                    className="h-9 rounded-xl border border-border bg-white px-3 text-sm focus:border-rose/40 focus:outline-none"
                  >
                    <option value="all">All Roles</option>
                    <option value="member">Members</option>
                    <option value="seller">Sellers</option>
                    <option value="provider">Providers</option>
                  </select>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-muted/30 text-left text-xs font-semibold text-muted-foreground">
                      <th className="px-4 py-3">User</th>
                      <th className="px-4 py-3">Role</th>
                      <th className="px-4 py-3 hidden md:table-cell">Location</th>
                      <th className="px-4 py-3 hidden lg:table-cell">Followers</th>
                      <th className="px-4 py-3 hidden lg:table-cell">Joined</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {filteredUsers.map((user) => (
                      <tr key={user.id} className="hover:bg-muted/20 transition">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <Image src={user.avatar} alt="" width={32} height={32} className="rounded-full" unoptimized />
                            <div>
                              <p className="text-sm font-semibold">{user.displayName}</p>
                              <p className="text-xs text-muted-foreground">@{user.username}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <Badge variant={user.role === 'provider' ? 'secondary' : user.role === 'seller' ? 'default' : 'outline'} className="text-[10px]">
                            {user.role}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 hidden md:table-cell text-sm text-muted-foreground">{user.location}</td>
                        <td className="px-4 py-3 hidden lg:table-cell text-sm font-medium">{formatNumber(user.followersCount)}</td>
                        <td className="px-4 py-3 hidden lg:table-cell text-sm text-muted-foreground">
                          {new Date(user.joinedAt).toLocaleDateString()}
                        </td>
                        <td className="px-4 py-3">
                          <Badge variant={user.isVerified ? 'success' : 'warning'} className="text-[10px]">
                            {user.isVerified ? 'Verified' : 'Pending'}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1">
                            <button className="flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground">
                              <Eye className="h-3.5 w-3.5" />
                            </button>
                            <button className="flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground hover:bg-emerald-50 hover:text-emerald-700">
                              <CheckCircle className="h-3.5 w-3.5" />
                            </button>
                            <button className="flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground hover:bg-red-50 hover:text-red-600">
                              <XCircle className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex items-center justify-between border-t border-border px-4 py-3">
                <p className="text-xs text-muted-foreground">Showing {filteredUsers.length} of {MOCK_USERS.length} users</p>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" disabled>Previous</Button>
                  <Button variant="outline" size="sm">Next</Button>
                </div>
              </div>
            </GlassCard>
          </TabsContent>

          {/* Analytics tab */}
          <TabsContent value="analytics" className="mt-4 space-y-4">
            <div className="grid gap-4 lg:grid-cols-2">
              <GlassCard className="p-5">
                <h3 className="mb-4 font-syne font-bold">Monthly Revenue</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={REVENUE_DATA}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₦${(v / 1000).toFixed(0)}K`} />
                    <Tooltip formatter={(v) => formatPrice(v as number)} />
                    <Bar dataKey="revenue" fill="#E85D75" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </GlassCard>

              <GlassCard className="p-5">
                <h3 className="mb-4 font-syne font-bold">Weekly Engagement</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={ENGAGEMENT_DATA}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="day" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                    <Tooltip />
                    <Line type="monotone" dataKey="likes" stroke="#E85D75" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="comments" stroke="#5B2A4A" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="shares" stroke="#C8B6FF" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </GlassCard>
            </div>
          </TabsContent>

          {/* Moderation tab */}
          <TabsContent value="moderation" className="mt-4">
            <GlassCard className="overflow-hidden">
              <div className="border-b border-border p-4">
                <h3 className="font-syne font-bold">Moderation Queue</h3>
                <p className="text-xs text-muted-foreground mt-0.5">{MODERATION_QUEUE.length} items need attention</p>
              </div>
              <div className="divide-y divide-border">
                {MODERATION_QUEUE.map((item) => (
                  <div key={item.id} className="flex items-center gap-4 p-4 hover:bg-muted/20 transition">
                    <Image src={item.user.avatar} alt="" width={40} height={40} className="rounded-full flex-shrink-0" unoptimized />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className={cn('rounded-full px-2 py-0.5 text-[10px] font-bold', severityColors[item.severity])}>
                          {item.severity.toUpperCase()}
                        </span>
                        <span className="text-xs font-semibold text-foreground">{item.type}</span>
                        <span className="text-[10px] text-muted-foreground">{item.time}</span>
                      </div>
                      <p className="text-sm text-foreground">{item.content}</p>
                      <p className="text-xs text-muted-foreground">by @{item.user.username}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <Button size="sm" variant="outline" className="text-emerald-700 border-emerald-200 hover:bg-emerald-50">
                        <CheckCircle className="mr-1.5 h-3.5 w-3.5" />Approve
                      </Button>
                      <Button size="sm" variant="outline" className="text-red-600 border-red-200 hover:bg-red-50">
                        <XCircle className="mr-1.5 h-3.5 w-3.5" />Reject
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </TabsContent>
        </Tabs>
      </div>
    </PageTransition>
  )
}
