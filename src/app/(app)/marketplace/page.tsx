'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, SlidersHorizontal, Grid3X3, List } from 'lucide-react'
import { PageTransition } from '@/components/shared/PageTransition'
import { ProductCard } from '@/components/marketplace/ProductCard'
import { CartDrawer } from '@/components/marketplace/CartDrawer'
import { MOCK_PRODUCTS } from '@/data/products'
import { PRODUCT_CATEGORIES } from '@/lib/constants'
import { staggerChildren, fadeUp } from '@/lib/animations'
import { cn } from '@/lib/utils'

export default function MarketplacePage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [search, setSearch] = useState('')
  const [gridView, setGridView] = useState<'grid' | 'list'>('grid')
  const [sortBy, setSortBy] = useState('featured')

  const filtered = MOCK_PRODUCTS.filter((p) => {
    const matchCategory = activeCategory === 'all' || p.category === activeCategory
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase())
    return matchCategory && matchSearch
  })

  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="font-syne text-2xl font-bold text-foreground">Marketplace</h1>
          <p className="text-sm text-muted-foreground">Discover amazing products from women entrepreneurs</p>
        </div>

        {/* Search + controls */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-10 w-full rounded-xl border border-border bg-white pl-10 pr-4 text-sm focus:border-rose/40 focus:outline-none focus:ring-2 focus:ring-rose/20"
            />
          </div>
          <div className="flex items-center gap-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="h-10 rounded-xl border border-border bg-white px-3 text-sm focus:border-rose/40 focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
            <button
              onClick={() => setGridView(gridView === 'grid' ? 'list' : 'grid')}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-white text-muted-foreground hover:text-rose transition"
            >
              {gridView === 'grid' ? <List className="h-4 w-4" /> : <Grid3X3 className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Category pills */}
        <div className="mb-6 flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {PRODUCT_CATEGORIES.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveCategory(id)}
              className={cn(
                'flex flex-shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all',
                activeCategory === id
                  ? 'bg-gradient-brand text-white shadow-rose-sm'
                  : 'bg-white text-muted-foreground hover:bg-rose/5 hover:text-rose border border-border'
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </div>

        {/* Results count */}
        <p className="mb-4 text-sm text-muted-foreground">
          Showing <span className="font-semibold text-foreground">{filtered.length}</span> products
        </p>

        {/* Products grid */}
        <motion.div
          variants={staggerChildren}
          initial="hidden"
          animate="visible"
          className={cn(
            'grid gap-4',
            gridView === 'grid' ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4' : 'grid-cols-1'
          )}
        >
          {filtered.map((product) => (
            <motion.div key={product.id} variants={fadeUp}>
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-lg font-semibold text-foreground">No products found</p>
            <p className="text-sm text-muted-foreground">Try a different category or search term</p>
          </div>
        )}
      </div>

      <CartDrawer />
    </PageTransition>
  )
}
