'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search } from 'lucide-react'
import { PageTransition } from '@/components/shared/PageTransition'
import { ServiceCard } from '@/components/services/ServiceCard'
import { BookingModal } from '@/components/services/BookingModal'
import { MOCK_SERVICES } from '@/data/services'
import { SERVICE_CATEGORIES } from '@/lib/constants'
import { staggerChildren, fadeUp } from '@/lib/animations'
import { Service } from '@/types/service'
import { cn } from '@/lib/utils'

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [search, setSearch] = useState('')
  const [bookingService, setBookingService] = useState<Service | null>(null)

  const filtered = MOCK_SERVICES.filter((s) => {
    const matchCat = activeCategory === 'all' || s.category === activeCategory
    const matchSearch = !search || s.title.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="mb-6">
          <h1 className="font-syne text-2xl font-bold">Services</h1>
          <p className="text-sm text-muted-foreground">Book professional services from talented women</p>
        </div>

        {/* Search */}
        <div className="relative mb-6 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search services..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-10 w-full rounded-xl border border-border bg-white pl-10 pr-4 text-sm focus:border-rose/40 focus:outline-none focus:ring-2 focus:ring-rose/20"
          />
        </div>

        {/* Category pills */}
        <div className="mb-6 flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {SERVICE_CATEGORIES.map(({ id, label, icon: Icon }) => (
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

        {/* Services grid */}
        <motion.div
          variants={staggerChildren}
          initial="hidden"
          animate="visible"
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {filtered.map((service) => (
            <motion.div key={service.id} variants={fadeUp}>
              <ServiceCard service={service} onBook={() => setBookingService(service)} />
            </motion.div>
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-lg font-semibold">No services found</p>
            <p className="text-sm text-muted-foreground">Try a different category or search term</p>
          </div>
        )}
      </div>

      <BookingModal
        service={bookingService}
        open={!!bookingService}
        onClose={() => setBookingService(null)}
      />
    </PageTransition>
  )
}
