'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Star, MapPin, Globe, CheckCircle } from 'lucide-react'
import { Service } from '@/types/service'
import { UserAvatar } from '@/components/shared/UserAvatar'
import { VerifiedBadge } from '@/components/shared/VerifiedBadge'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatPrice, formatNumber } from '@/lib/utils'

interface ServiceCardProps {
  service: Service
  onBook?: () => void
}

export function ServiceCard({ service, onBook }: ServiceCardProps) {
  const startingPrice = Math.min(...service.packages.map((p) => p.price))

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow hover:shadow-card-hover"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={service.images[0]}
          alt={service.title}
          fill
          className="object-cover transition-transform duration-500 hover:scale-105"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute bottom-3 left-3 flex items-center gap-2">
          {service.isRemote ? (
            <Badge variant="glass" className="flex items-center gap-1">
              <Globe className="h-3 w-3" /> Remote
            </Badge>
          ) : (
            <Badge variant="glass" className="flex items-center gap-1">
              <MapPin className="h-3 w-3" /> In-person
            </Badge>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Provider */}
        <div className="mb-3 flex items-center gap-2">
          <UserAvatar user={service.provider} size="sm" showOnline />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1">
              <p className="truncate text-xs font-semibold">{service.provider.displayName}</p>
              {service.provider.isVerified && <VerifiedBadge />}
            </div>
            {service.location && (
              <p className="flex items-center gap-0.5 text-[10px] text-muted-foreground">
                <MapPin className="h-2.5 w-2.5" />
                {service.location}
              </p>
            )}
          </div>
        </div>

        <h3 className="mb-2 font-syne text-base font-bold text-foreground line-clamp-2">
          {service.title}
        </h3>

        <p className="mb-3 text-xs text-muted-foreground line-clamp-2">{service.description}</p>

        <div className="mb-3 flex items-center gap-3 text-xs">
          <div className="flex items-center gap-1">
            <Star className="h-3 w-3 fill-gold text-gold" />
            <span className="font-semibold">{service.rating}</span>
            <span className="text-muted-foreground">({service.reviewsCount})</span>
          </div>
          {service.completedBookings && (
            <div className="flex items-center gap-1 text-muted-foreground">
              <CheckCircle className="h-3 w-3 text-emerald-500" />
              <span>{formatNumber(service.completedBookings)} booked</span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] text-muted-foreground">Starting from</p>
            <p className="font-syne text-lg font-bold text-rose">{formatPrice(startingPrice)}</p>
          </div>
          <Button size="sm" onClick={onBook}>Book Now</Button>
        </div>
      </div>
    </motion.div>
  )
}
