'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Bell, Search, ShoppingCart, Settings, LogOut, User, HelpCircle } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { UserAvatar } from '@/components/shared/UserAvatar'
import { VerifiedBadge } from '@/components/shared/VerifiedBadge'
import { useAuthStore } from '@/store/useAuthStore'
import { useCartStore } from '@/store/useCartStore'
import { NAV_LINKS } from '@/lib/constants'
import { cn } from '@/lib/utils'

const NOTIFICATIONS = [
  { id: '1', text: 'New order for Vitamin C Serum', time: '5 min ago', unread: true },
  { id: '2', text: 'Zara Ibrahim is now following you', time: '1 hr ago', unread: true },
  { id: '3', text: 'Your booking has been confirmed', time: '3 hr ago', unread: false },
  { id: '4', text: 'New 5-star review on your product', time: 'Yesterday', unread: false },
]

export function TopNav() {
  const pathname = usePathname()
  const { user } = useAuthStore()
  const { itemCount, openCart } = useCartStore()
  const [searchFocused, setSearchFocused] = useState(false)
  const [searchValue, setSearchValue] = useState('')

  const currentPage = NAV_LINKS.find((l) => pathname.startsWith(l.href))?.label ?? 'Dashboard'
  const unreadCount = NOTIFICATIONS.filter((n) => n.unread).length

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-border bg-white/80 backdrop-blur-xl px-4 sm:px-6">
      {/* Page title */}
      <div className="hidden sm:block">
        <h1 className="font-syne text-lg font-bold text-foreground">{currentPage}</h1>
      </div>

      {/* Search bar */}
      <div className={cn('relative flex items-center transition-all duration-300', searchFocused ? 'w-72' : 'w-56')}>
        <Search className="absolute left-3 h-4 w-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search..."
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          className="h-9 w-full rounded-xl border border-border bg-muted/50 pl-9 pr-4 text-sm transition-all placeholder:text-muted-foreground focus:border-rose/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose/20"
        />
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2">
        {/* Cart */}
        <button
          onClick={openCart}
          className="relative flex h-9 w-9 items-center justify-center rounded-xl text-muted-foreground transition hover:bg-muted hover:text-foreground"
        >
          <ShoppingCart className="h-5 w-5" />
          {itemCount() > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose text-[10px] font-bold text-white">
              {itemCount()}
            </span>
          )}
        </button>

        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="relative flex h-9 w-9 items-center justify-center rounded-xl text-muted-foreground transition hover:bg-muted hover:text-foreground">
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose text-[10px] font-bold text-white">
                  {unreadCount}
                </span>
              )}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel className="flex items-center justify-between">
              Notifications
              <span className="text-xs font-normal text-rose">Mark all read</span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {NOTIFICATIONS.map((n) => (
              <DropdownMenuItem key={n.id} className={cn('flex flex-col items-start gap-0.5 py-3', n.unread && 'bg-rose/3')}>
                <div className="flex w-full items-start gap-2">
                  {n.unread && <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-rose" />}
                  <p className={cn('text-xs leading-relaxed', n.unread ? 'font-medium' : 'text-muted-foreground')}>{n.text}</p>
                </div>
                <p className="ml-3.5 text-[10px] text-muted-foreground">{n.time}</p>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* User menu */}
        {user && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-2 rounded-xl p-1 transition hover:bg-muted">
                <UserAvatar user={user} size="sm" showOnline />
                <div className="hidden text-left sm:block">
                  <div className="flex items-center gap-1">
                    <p className="text-xs font-semibold leading-none">{user.displayName.split(' ')[0]}</p>
                    {user.isVerified && <VerifiedBadge size="sm" />}
                  </div>
                </div>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52">
              <DropdownMenuLabel>{user.displayName}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href={`/profile/${user.username}`} className="flex items-center gap-2">
                  <User className="h-4 w-4" /> View Profile
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/settings" className="flex items-center gap-2">
                  <Settings className="h-4 w-4" /> Settings
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex items-center gap-2">
                <HelpCircle className="h-4 w-4" /> Help Center
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="flex items-center gap-2 text-rose focus:text-rose">
                <LogOut className="h-4 w-4" /> Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </header>
  )
}
