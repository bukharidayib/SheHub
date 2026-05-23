'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { MapPin, Globe, Calendar, Star, MessageCircle, Share2, MoreHorizontal, Grid3X3, ShoppingBag, Briefcase, Rss } from 'lucide-react'
import { PageTransition } from '@/components/shared/PageTransition'
import { UserAvatar } from '@/components/shared/UserAvatar'
import { VerifiedBadge } from '@/components/shared/VerifiedBadge'
import { GlassCard } from '@/components/shared/GlassCard'
import { PostCard } from '@/components/feed/PostCard'
import { ProductCard } from '@/components/marketplace/ProductCard'
import { ServiceCard } from '@/components/services/ServiceCard'
import { BookingModal } from '@/components/services/BookingModal'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { MOCK_USERS, CURRENT_USER } from '@/data/users'
import { MOCK_POSTS } from '@/data/posts'
import { MOCK_PRODUCTS } from '@/data/products'
import { MOCK_SERVICES } from '@/data/services'
import { formatNumber } from '@/lib/utils'
import { staggerChildren, fadeUp } from '@/lib/animations'
import { Service } from '@/types/service'

export default function ProfilePage() {
  const { username } = useParams<{ username: string }>()
  const user = username === 'me' ? CURRENT_USER : (MOCK_USERS.find((u) => u.username === username) ?? MOCK_USERS[0])
  const isOwn = user.id === CURRENT_USER.id
  const [following, setFollowing] = useState(false)
  const [bookingService, setBookingService] = useState<Service | null>(null)

  const userPosts = MOCK_POSTS.filter((p) => p.author.id === user.id).slice(0, 6)
  const userProducts = MOCK_PRODUCTS.filter((p) => p.seller.id === user.id)
  const userServices = MOCK_SERVICES.filter((s) => s.provider.id === user.id)

  return (
    <PageTransition>
      <div className="mx-auto max-w-4xl">
        {/* Cover banner */}
        <div className="relative h-48 overflow-hidden sm:h-64">
          {user.coverImage ? (
            <Image src={user.coverImage} alt="Cover" fill className="object-cover" unoptimized />
          ) : (
            <div className="h-full bg-gradient-brand" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </div>

        {/* Profile header */}
        <div className="relative px-4 sm:px-6">
          {/* Avatar */}
          <div className="absolute -top-12 left-4 sm:left-6">
            <div className="relative">
              <div className="h-24 w-24 overflow-hidden rounded-3xl border-4 border-white shadow-lg sm:h-28 sm:w-28">
                <Image src={user.avatar} alt={user.displayName} fill className="object-cover" unoptimized />
              </div>
              {user.isOnline && (
                <span className="absolute bottom-1 right-1 h-4 w-4 rounded-full border-2 border-white bg-emerald-400" />
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-2 pt-3">
            {isOwn ? (
              <Button variant="outline" size="sm">Edit Profile</Button>
            ) : (
              <>
                <Button size="sm" asChild>
                  <a href={`/messages?to=${user.username}`}><MessageCircle className="mr-1.5 h-4 w-4" />Message</a>
                </Button>
                <Button
                  variant={following ? 'outline' : 'default'}
                  size="sm"
                  onClick={() => setFollowing(!following)}
                >
                  {following ? 'Following' : 'Follow'}
                </Button>
              </>
            )}
            <Button variant="ghost" size="icon-sm">
              <Share2 className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon-sm">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>

          {/* Bio section */}
          <div className="mt-6 pb-4">
            <div className="flex items-center gap-2 mb-1">
              <h1 className="font-syne text-2xl font-extrabold">{user.displayName}</h1>
              {user.isVerified && <VerifiedBadge size="md" />}
            </div>
            <p className="text-sm text-muted-foreground mb-2">@{user.username}</p>

            {user.tags && (
              <div className="mb-3 flex flex-wrap gap-1.5">
                {user.tags.map((tag) => (
                  <Badge key={tag} variant="lavender">{tag}</Badge>
                ))}
              </div>
            )}

            <p className="text-sm leading-relaxed text-foreground max-w-lg mb-3">{user.bio}</p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
              {user.location && (
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" /> {user.location}
                </span>
              )}
              {user.website && (
                <a href={user.website} className="flex items-center gap-1 text-rose hover:underline">
                  <Globe className="h-3.5 w-3.5" /> Website
                </a>
              )}
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" /> Joined {new Date(user.joinedAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </span>
              {user.rating && (
                <span className="flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 fill-gold text-gold" />
                  {user.rating} ({user.reviewsCount} reviews)
                </span>
              )}
            </div>
          </div>

          {/* Stats bar */}
          <motion.div
            variants={staggerChildren}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-3 gap-4 py-4 border-y border-border mb-6"
          >
            {[
              { label: 'Posts', value: user.postsCount },
              { label: 'Followers', value: user.followersCount },
              { label: 'Following', value: user.followingCount },
            ].map(({ label, value }) => (
              <motion.div key={label} variants={fadeUp} className="text-center">
                <p className="font-syne text-xl font-bold">{formatNumber(value)}</p>
                <p className="text-xs text-muted-foreground">{label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="px-4 pb-10 sm:px-6">
          <Tabs defaultValue="posts">
            <TabsList className="w-full mb-6">
              <TabsTrigger value="posts" className="flex-1">
                <Grid3X3 className="mr-1.5 h-4 w-4" />Posts
              </TabsTrigger>
              {userProducts.length > 0 && (
                <TabsTrigger value="products" className="flex-1">
                  <ShoppingBag className="mr-1.5 h-4 w-4" />Products
                </TabsTrigger>
              )}
              {userServices.length > 0 && (
                <TabsTrigger value="services" className="flex-1">
                  <Briefcase className="mr-1.5 h-4 w-4" />Services
                </TabsTrigger>
              )}
            </TabsList>

            <TabsContent value="posts">
              {userPosts.length > 0 ? (
                <div className="space-y-4">
                  {userPosts.map((post) => <PostCard key={post.id} post={post} />)}
                </div>
              ) : (
                <div className="py-12 text-center">
                  <Rss className="mx-auto mb-3 h-10 w-10 text-rose/30" />
                  <p className="text-sm text-muted-foreground">No posts yet</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="products">
              <div className="grid gap-4 grid-cols-2 sm:grid-cols-3">
                {userProducts.map((p) => <ProductCard key={p.id} product={p} />)}
              </div>
            </TabsContent>

            <TabsContent value="services">
              <div className="grid gap-4 sm:grid-cols-2">
                {userServices.map((s) => (
                  <ServiceCard key={s.id} service={s} onBook={() => setBookingService(s)} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <BookingModal
        service={bookingService}
        open={!!bookingService}
        onClose={() => setBookingService(null)}
      />
    </PageTransition>
  )
}
