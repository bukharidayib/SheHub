'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface GradientButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  variant?: 'brand' | 'gold' | 'outline'
  icon?: React.ReactNode
  iconPosition?: 'left' | 'right'
}

const sizeClasses = {
  sm: 'h-8 px-4 text-xs rounded-lg',
  md: 'h-10 px-6 text-sm rounded-xl',
  lg: 'h-12 px-8 text-base rounded-2xl',
  xl: 'h-14 px-10 text-base font-semibold rounded-2xl',
}

const variantClasses = {
  brand: 'bg-gradient-brand text-white shadow-rose-sm hover:shadow-rose-md',
  gold: 'bg-gradient-gold text-white shadow-sm hover:shadow-md',
  outline:
    'bg-transparent border-2 border-rose/30 text-rose hover:bg-rose/5 hover:border-rose/60 shadow-none',
}

export function GradientButton({
  size = 'md',
  variant = 'brand',
  icon,
  iconPosition = 'right',
  className,
  children,
  ...props
}: GradientButtonProps) {
  return (
    <motion.button
      whileHover={{ y: -2, transition: { duration: 0.15 } }}
      whileTap={{ scale: 0.97 }}
      className={cn(
        'inline-flex items-center justify-center gap-2 font-medium transition-all duration-200',
        sizeClasses[size],
        variantClasses[variant],
        'disabled:opacity-50 disabled:pointer-events-none',
        className
      )}
      {...(props as React.ComponentProps<typeof motion.button>)}
    >
      {icon && iconPosition === 'left' && icon}
      {children}
      {icon && iconPosition === 'right' && icon}
    </motion.button>
  )
}
