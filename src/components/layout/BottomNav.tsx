'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { BOTTOM_NAV_LINKS } from '@/lib/constants'

export function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex h-16 items-center justify-around border-t border-border bg-white/90 backdrop-blur-xl lg:hidden">
      {BOTTOM_NAV_LINKS.map(({ href, label, icon: Icon }) => {
        const isActive = pathname.startsWith(href)
        return (
          <Link key={href} href={href} className="flex flex-col items-center gap-1 py-2 px-4">
            <div className="relative">
              {isActive && (
                <motion.div
                  layoutId="bottom-nav-active"
                  className="absolute inset-0 -m-1.5 rounded-xl bg-rose/10"
                />
              )}
              <Icon className={cn('relative h-5 w-5 transition', isActive ? 'text-rose' : 'text-muted-foreground')} />
            </div>
            <span className={cn('text-[10px] font-medium transition', isActive ? 'text-rose' : 'text-muted-foreground')}>
              {label}
            </span>
          </Link>
        )
      })}
    </nav>
  )
}
