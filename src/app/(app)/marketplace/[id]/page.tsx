'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { Star, Heart, ShoppingCart, ArrowLeft, MapPin, Package, Shield, Truck } from 'lucide-react'
import { PageTransition } from '@/components/shared/PageTransition'
import { CartDrawer } from '@/components/marketplace/CartDrawer'
import { UserAvatar } from '@/components/shared/UserAvatar'
import { VerifiedBadge } from '@/components/shared/VerifiedBadge'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { GlassCard } from '@/components/shared/GlassCard'
import { MOCK_PRODUCTS } from '@/data/products'
import { useCartStore } from '@/store/useCartStore'
import { formatPrice } from '@/lib/utils'
import { cn } from '@/lib/utils'
import { scaleIn, staggerChildren, fadeUp } from '@/lib/animations'

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>()
  const product = MOCK_PRODUCTS.find((p) => p.id === id) ?? MOCK_PRODUCTS[0]

  const [activeImage, setActiveImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [selectedVariant, setSelectedVariant] = useState<Record<string, string>>({})
  const [wished, setWished] = useState(false)

  const { addItem } = useCartStore()

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        {/* Back */}
        <Link href="/marketplace" className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-rose transition">
          <ArrowLeft className="h-4 w-4" />
          Back to Marketplace
        </Link>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Images */}
          <div className="space-y-3">
            <motion.div
              variants={scaleIn}
              initial="hidden"
              animate="visible"
              className="relative aspect-square overflow-hidden rounded-3xl bg-gray-100"
            >
              <Image
                src={product.images[activeImage]}
                alt={product.name}
                fill
                className="object-cover"
                unoptimized
                priority
              />
              {product.badge && (
                <div className="absolute left-4 top-4">
                  <Badge>{product.badge.toUpperCase()}</Badge>
                </div>
              )}
              <button
                onClick={() => setWished(!wished)}
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-sm"
              >
                <Heart className={cn('h-5 w-5', wished ? 'fill-rose text-rose' : 'text-muted-foreground')} />
              </button>
            </motion.div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-2">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={cn(
                      'relative h-16 w-16 overflow-hidden rounded-xl transition',
                      activeImage === i ? 'ring-2 ring-rose ring-offset-2' : 'opacity-60 hover:opacity-100'
                    )}
                  >
                    <Image src={img} alt="" fill className="object-cover" unoptimized />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <motion.div
            variants={staggerChildren}
            initial="hidden"
            animate="visible"
            className="space-y-4"
          >
            <motion.div variants={fadeUp}>
              <h1 className="font-syne text-2xl font-bold text-foreground">{product.name}</h1>
              <div className="mt-2 flex items-center gap-3">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={cn('h-4 w-4', i < Math.floor(product.rating) ? 'fill-gold text-gold' : 'text-muted')} />
                  ))}
                  <span className="ml-1 text-sm font-semibold">{product.rating}</span>
                </div>
                <span className="text-sm text-muted-foreground">({product.reviewsCount} reviews)</span>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="flex items-baseline gap-3">
              <span className="font-syne text-3xl font-bold text-rose">{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <>
                  <span className="text-lg text-muted-foreground line-through">{formatPrice(product.originalPrice)}</span>
                  <Badge variant="gold">{discount}% OFF</Badge>
                </>
              )}
            </motion.div>

            {/* Seller */}
            <motion.div variants={fadeUp}>
              <GlassCard className="flex items-center gap-3 p-3">
                <UserAvatar user={product.seller} size="md" showOnline showVerified />
                <div>
                  <div className="flex items-center gap-1">
                    <p className="text-sm font-semibold">{product.seller.displayName}</p>
                    {product.seller.isVerified && <VerifiedBadge />}
                  </div>
                  <p className="text-xs text-muted-foreground">{product.seller.location}</p>
                </div>
                <Button size="sm" variant="outline" className="ml-auto">View Shop</Button>
              </GlassCard>
            </motion.div>

            {/* Variants */}
            {product.variants?.map((variant) => (
              <motion.div key={variant.type} variants={fadeUp}>
                <p className="mb-2 text-sm font-semibold">{variant.type}</p>
                <div className="flex flex-wrap gap-2">
                  {variant.options.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setSelectedVariant((s) => ({ ...s, [variant.type]: opt }))}
                      className={cn(
                        'rounded-xl border px-4 py-1.5 text-sm font-medium transition',
                        selectedVariant[variant.type] === opt
                          ? 'border-rose bg-rose/5 text-rose'
                          : 'border-border text-foreground hover:border-rose/40'
                      )}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </motion.div>
            ))}

            {/* Quantity */}
            <motion.div variants={fadeUp} className="flex items-center gap-3">
              <p className="text-sm font-semibold">Quantity</p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-border hover:bg-muted"
                >
                  −
                </button>
                <span className="w-8 text-center text-sm font-bold">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-border hover:bg-muted"
                >
                  +
                </button>
              </div>
              {product.stockCount && (
                <p className="text-xs text-muted-foreground">{product.stockCount} in stock</p>
              )}
            </motion.div>

            {/* CTA */}
            <motion.div variants={fadeUp} className="flex gap-3">
              <Button className="flex-1 h-12" onClick={() => addItem(product)}>
                <ShoppingCart className="mr-2 h-4 w-4" />
                Add to Cart
              </Button>
              <Button variant="secondary" className="flex-1 h-12">
                Buy Now
              </Button>
            </motion.div>

            {/* Trust badges */}
            <motion.div variants={fadeUp} className="grid grid-cols-3 gap-3">
              {[
                { icon: Shield, label: 'Buyer Protection' },
                { icon: Truck, label: 'Fast Delivery' },
                { icon: Package, label: 'Easy Returns' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-1 rounded-xl bg-muted/50 p-3 text-center">
                  <Icon className="h-5 w-5 text-rose" />
                  <span className="text-[10px] font-medium text-muted-foreground">{label}</span>
                </div>
              ))}
            </motion.div>

            {/* Description */}
            <motion.div variants={fadeUp}>
              <h3 className="mb-2 font-syne font-bold">About this product</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{product.description}</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
      <CartDrawer />
    </PageTransition>
  )
}
