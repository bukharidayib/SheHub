import Image from 'next/image'
import { cn } from '@/lib/utils'
import { getInitials } from '@/lib/utils'
import { VerifiedBadge } from './VerifiedBadge'
import { User } from '@/types/user'

interface UserAvatarProps {
  user: Pick<User, 'displayName' | 'avatar' | 'isOnline' | 'isVerified'>
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
  showOnline?: boolean
  showVerified?: boolean
  className?: string
}

const sizeMap = {
  xs: { container: 'h-6 w-6', text: 'text-[8px]', online: 'h-1.5 w-1.5', verified: 'sm' as const },
  sm: { container: 'h-8 w-8', text: 'text-xs', online: 'h-2 w-2', verified: 'sm' as const },
  md: { container: 'h-10 w-10', text: 'text-sm', online: 'h-2.5 w-2.5', verified: 'sm' as const },
  lg: { container: 'h-12 w-12', text: 'text-base', online: 'h-3 w-3', verified: 'md' as const },
  xl: { container: 'h-16 w-16', text: 'text-lg', online: 'h-3.5 w-3.5', verified: 'md' as const },
  '2xl': { container: 'h-24 w-24', text: 'text-2xl', online: 'h-4 w-4', verified: 'lg' as const },
}

export function UserAvatar({
  user,
  size = 'md',
  showOnline = false,
  showVerified = false,
  className,
}: UserAvatarProps) {
  const s = sizeMap[size]

  return (
    <div className={cn('relative flex-shrink-0', className)}>
      <div className={cn('relative overflow-hidden rounded-full ring-2 ring-white', s.container)}>
        {user.avatar ? (
          <Image
            src={user.avatar}
            alt={user.displayName}
            fill
            className="object-cover"
            unoptimized
          />
        ) : (
          <div className={cn('flex h-full w-full items-center justify-center bg-gradient-brand text-white font-bold', s.text)}>
            {getInitials(user.displayName)}
          </div>
        )}
      </div>
      {showOnline && user.isOnline && (
        <span
          className={cn(
            'absolute bottom-0 right-0 rounded-full border-2 border-white bg-emerald-400',
            s.online
          )}
        />
      )}
      {showVerified && user.isVerified && (
        <span className="absolute -bottom-0.5 -right-0.5">
          <VerifiedBadge size={s.verified} />
        </span>
      )}
    </div>
  )
}
