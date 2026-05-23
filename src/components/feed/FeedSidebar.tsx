'use client'

import Image from 'next/image'
import Link from 'next/link'
import { TrendingUp, Hash } from 'lucide-react'
import { GlassCard } from '@/components/shared/GlassCard'
import { UserAvatar } from '@/components/shared/UserAvatar'
import { VerifiedBadge } from '@/components/shared/VerifiedBadge'
import { Button } from '@/components/ui/button'
import { MOCK_USERS } from '@/data/users'
import { formatNumber } from '@/lib/utils'

const TRENDING_TAGS = [
  { tag: 'NigerianFashion', posts: 12400 },
  { tag: 'WomenInBusiness', posts: 9800 },
  { tag: 'MadeInAfrica', posts: 8300 },
  { tag: 'SheHubCommunity', posts: 7600 },
  { tag: 'AfricanBeauty', posts: 6900 },
]

const SUGGESTED_USERS = MOCK_USERS.slice(0, 4)

export function FeedSidebar() {
  return (
    <div className="space-y-4">
      {/* Trending */}
      <GlassCard className="p-4">
        <div className="mb-3 flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-rose" />
          <h3 className="font-syne text-sm font-bold">Trending</h3>
        </div>
        <div className="space-y-2">
          {TRENDING_TAGS.map((t, i) => (
            <div key={t.tag} className="flex items-center justify-between group cursor-pointer">
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground font-medium w-4">{i + 1}</span>
                <div>
                  <p className="text-sm font-semibold text-foreground group-hover:text-rose transition">
                    #{t.tag}
                  </p>
                  <p className="text-[10px] text-muted-foreground">{formatNumber(t.posts)} posts</p>
                </div>
              </div>
              <Hash className="h-3 w-3 text-muted-foreground" />
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Suggested */}
      <GlassCard className="p-4">
        <h3 className="mb-3 font-syne text-sm font-bold">Suggested for You</h3>
        <div className="space-y-3">
          {SUGGESTED_USERS.map((user) => (
            <div key={user.id} className="flex items-center gap-2.5">
              <UserAvatar user={user} size="sm" showOnline />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1">
                  <p className="truncate text-xs font-semibold">{user.displayName}</p>
                  {user.isVerified && <VerifiedBadge size="sm" />}
                </div>
                <p className="text-[10px] text-muted-foreground">{formatNumber(user.followersCount)} followers</p>
              </div>
              <Button size="icon-sm" variant="outline" className="flex-shrink-0 text-xs h-7 w-auto px-2.5">
                Follow
              </Button>
            </div>
          ))}
        </div>
        <Link href="/marketplace" className="mt-3 block text-center text-xs font-semibold text-rose hover:underline">
          View more
        </Link>
      </GlassCard>
    </div>
  )
}
