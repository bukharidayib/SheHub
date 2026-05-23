'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, LogOut, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'
import { NAV_LINKS } from '@/lib/constants'
import { UserAvatar } from '@/components/shared/UserAvatar'
import { VerifiedBadge } from '@/components/shared/VerifiedBadge'
import { useAuthStore } from '@/store/useAuthStore'
import { useUIStore } from '@/store/useUIStore'

export function Sidebar() {
  const pathname = usePathname()
  const { user } = useAuthStore()
  const { sidebarOpen, toggleSidebar } = useUIStore()

  return (
    <motion.aside
      animate={{ width: sidebarOpen ? 256 : 72 }}
      transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
      className="relative hidden flex-col border-r border-border bg-white lg:flex h-screen sticky top-0"
    >
      {/* Logo */}
      <div className={cn('flex h-16 items-center border-b border-border px-4', sidebarOpen ? 'justify-between' : 'justify-center')}>
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2 font-syne text-lg font-extrabold"
            >
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-brand text-white font-bold text-sm">
                S
              </div>
              She<span className="gradient-text">Hub</span>
            </motion.div>
          )}
        </AnimatePresence>
        {!sidebarOpen && (
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-brand text-white font-bold text-sm">
            S
          </div>
        )}
        <button
          onClick={toggleSidebar}
          className="flex h-7 w-7 items-center justify-center rounded-lg border border-border bg-white text-muted-foreground hover:bg-muted transition"
        >
          {sidebarOpen ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
        </button>
      </div>

      {/* Nav links */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
        {NAV_LINKS.map(({ href, label, icon: Icon }) => {
          const isActive = pathname.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all',
                isActive
                  ? 'bg-rose/10 text-rose'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              <Icon className={cn('flex-shrink-0 h-5 w-5', isActive ? 'text-rose' : '')} />
              <AnimatePresence>
                {sidebarOpen && (
                  <motion.span
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 'auto' }}
                    exit={{ opacity: 0, width: 0 }}
                    className="whitespace-nowrap overflow-hidden"
                  >
                    {label}
                  </motion.span>
                )}
              </AnimatePresence>
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-rose"
                />
              )}
            </Link>
          )
        })}
      </nav>

      {/* Bottom user section */}
      {user && (
        <div className="border-t border-border p-3">
          <div className={cn('flex items-center gap-3', !sidebarOpen && 'justify-center')}>
            <UserAvatar user={user} size="sm" showOnline />
            <AnimatePresence>
              {sidebarOpen && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex-1 min-w-0"
                >
                  <div className="flex items-center gap-1">
                    <p className="truncate text-sm font-semibold">{user.displayName}</p>
                    {user.isVerified && <VerifiedBadge />}
                  </div>
                  <p className="truncate text-xs text-muted-foreground">@{user.username}</p>
                </motion.div>
              )}
            </AnimatePresence>
            {sidebarOpen && (
              <div className="flex gap-1">
                <button className="p-1 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted">
                  <Settings className="h-4 w-4" />
                </button>
                <button className="p-1 rounded-lg text-muted-foreground hover:text-rose hover:bg-rose/5">
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </motion.aside>
  )
}
