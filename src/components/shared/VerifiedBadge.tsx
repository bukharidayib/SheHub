import { CheckCircle2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface VerifiedBadgeProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizes = {
  sm: 'h-3.5 w-3.5',
  md: 'h-4 w-4',
  lg: 'h-5 w-5',
}

export function VerifiedBadge({ size = 'sm', className }: VerifiedBadgeProps) {
  return (
    <CheckCircle2
      className={cn(sizes[size], 'fill-gold text-white', className)}
      strokeWidth={2.5}
    />
  )
}
