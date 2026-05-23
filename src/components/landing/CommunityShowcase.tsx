'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Heart, ShoppingBag, Star, Users } from 'lucide-react'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { UserAvatar } from '@/components/shared/UserAvatar'
import { VerifiedBadge } from '@/components/shared/VerifiedBadge'
import { staggerChildren, fadeUp } from '@/lib/animations'
import { MOCK_PRODUCTS } from '@/data/products'
import { MOCK_USERS } from '@/data/users'
import { formatPrice } from '@/lib/utils'

export function CommunityShowcase() {
  const featuredProducts = MOCK_PRODUCTS.slice(0, 6)
  const featuredCreators = MOCK_USERS.slice(0, 4)

  return (
    <section className="section-padding bg-white">
      <div className="container mx-auto max-w-7xl container-padding">
        <SectionHeading
          badge="Community"
          title="Discover amazing "
          highlight="women creators"
          subtitle="Thousands of talented women entrepreneurs are building incredible businesses on SheHub."
        />

        {/* Product masonry grid */}
        <motion.div
          variants={staggerChildren}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="mb-16 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4"
        >
          {featuredProducts.map((product, i) => (
            <motion.div
              key={product.id}
              variants={fadeUp}
              className={`group relative overflow-hidden rounded-2xl bg-gray-100 shadow-sm cursor-pointer ${
                i === 0 || i === 3 ? 'row-span-2' : ''
              }`}
              whileHover={{ scale: 1.02 }}
            >
              <div className={`relative w-full ${i === 0 || i === 3 ? 'aspect-[3/4]' : 'aspect-square'}`}>
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  unoptimized
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 translate-y-4 p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="text-xs font-semibold text-white line-clamp-2">{product.name}</p>
                  <p className="text-sm font-bold text-gold">{formatPrice(product.price)}</p>
                </div>
                {/* Like button */}
                <button className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
                  <Heart className="h-4 w-4 text-rose" />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Featured creators */}
        <SectionHeading
          badge="Top Creators"
          title="Meet our "
          highlight="top entrepreneurs"
          subtitle=""
        />

        <motion.div
          variants={staggerChildren}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {featuredCreators.map((creator) => (
            <motion.div key={creator.id} variants={fadeUp}>
              <Link href={`/profile/${creator.username}`}>
                <div className="group glass rounded-2xl p-5 transition-all hover:-translate-y-1 hover:shadow-card-hover">
                  <div className="mb-4 flex items-center gap-3">
                    <UserAvatar user={creator} size="lg" showOnline showVerified />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1">
                        <p className="truncate font-syne text-sm font-bold">{creator.displayName}</p>
                        {creator.isVerified && <VerifiedBadge />}
                      </div>
                      <p className="truncate text-xs text-muted-foreground">@{creator.username}</p>
                    </div>
                  </div>
                  <p className="mb-3 text-xs text-muted-foreground line-clamp-2">{creator.bio}</p>
                  <div className="flex items-center gap-3 text-xs">
                    <div className="flex items-center gap-1">
                      <Users className="h-3 w-3 text-rose" />
                      <span className="font-semibold">{(creator.followersCount / 1000).toFixed(1)}K</span>
                    </div>
                    {creator.rating && (
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-gold text-gold" />
                        <span className="font-semibold">{creator.rating}</span>
                      </div>
                    )}
                    <div className="ml-auto">
                      <span className="rounded-full bg-rose/10 px-2 py-0.5 text-[10px] font-semibold text-rose capitalize">
                        {creator.role}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

