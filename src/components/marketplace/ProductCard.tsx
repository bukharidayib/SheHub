'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, ShoppingCart, Star } from 'lucide-react'
import { Product } from '@/types/product'
import { UserAvatar } from '@/components/shared/UserAvatar'
import { Badge } from '@/components/ui/badge'
import { useCartStore } from '@/store/useCartStore'
import { formatPrice } from '@/lib/utils'
import { cn } from '@/lib/utils'

const BADGE_CONFIG = {
  new: { label: 'New', variant: 'default' as const },
  sale: { label: 'Sale', variant: 'gold' as const },
  bestseller: { label: 'Best Seller', variant: 'secondary' as const },
  limited: { label: 'Limited', variant: 'destructive' as const },
}

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const [wished, setWished] = useState(false)
  const [hovered, setHovered] = useState(false)
  const { addItem } = useCartStore()

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <div
      className="group relative overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <Link href={`/marketplace/${product.id}`}>
        <div className="relative aspect-square overflow-hidden">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            unoptimized
          />

          {/* Badges */}
          <div className="absolute left-3 top-3 flex flex-col gap-1">
            {product.badge && (
              <Badge variant={BADGE_CONFIG[product.badge].variant} className="text-[10px]">
                {BADGE_CONFIG[product.badge].label}
              </Badge>
            )}
            {discount > 0 && (
              <Badge variant="gold" className="text-[10px]">-{discount}%</Badge>
            )}
          </div>

          {/* Wishlist */}
          <button
            onClick={(e) => { e.preventDefault(); setWished(!wished) }}
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm transition hover:scale-110"
          >
            <Heart className={cn('h-4 w-4 transition', wished ? 'fill-rose text-rose' : 'text-muted-foreground')} />
          </button>

          {/* Quick add to cart */}
          <AnimatePresence>
            {hovered && (
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                className="absolute inset-x-0 bottom-0"
              >
                <button
                  onClick={(e) => { e.preventDefault(); addItem(product) }}
                  className="flex w-full items-center justify-center gap-2 bg-gradient-brand py-3 text-xs font-semibold text-white shadow-rose-md"
                >
                  <ShoppingCart className="h-4 w-4" />
                  Add to Cart
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Link>

      {/* Info */}
      <div className="p-3">
        <div className="mb-1 flex items-center gap-1.5">
          <UserAvatar user={product.seller} size="xs" />
          <span className="truncate text-[10px] text-muted-foreground">{product.seller.displayName}</span>
        </div>

        <Link href={`/marketplace/${product.id}`}>
          <h3 className="mb-1.5 text-sm font-semibold text-foreground line-clamp-2 hover:text-rose transition">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-1 mb-2">
          <Star className="h-3 w-3 fill-gold text-gold" />
          <span className="text-xs font-semibold">{product.rating}</span>
          <span className="text-[10px] text-muted-foreground">({product.reviewsCount})</span>
        </div>

        <div className="flex items-baseline gap-1.5">
          <span className="font-syne text-base font-bold text-rose">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="text-xs text-muted-foreground line-through">{formatPrice(product.originalPrice)}</span>
          )}
        </div>
      </div>
    </div>
  )
}
