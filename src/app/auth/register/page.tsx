'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { Eye, EyeOff, Loader2, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { GlassCard } from '@/components/shared/GlassCard'
import { staggerChildren, fadeUp } from '@/lib/animations'
import { cn } from '@/lib/utils'

const schema = z.object({
  displayName: z.string().min(2, 'Name must be at least 2 characters'),
  username: z
    .string()
    .min(3, 'Username must be at least 3 characters')
    .regex(/^[a-z0-9_]+$/, 'Only lowercase letters, numbers, and underscores'),
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  role: z.enum(['member', 'seller', 'provider']),
})

type FormData = z.infer<typeof schema>

const ROLES = [
  { id: 'member', label: 'Client / Member', desc: 'Browse, buy, and hire services' },
  { id: 'seller', label: 'Product Seller', desc: 'Sell physical or digital products' },
  { id: 'provider', label: 'Service Provider', desc: 'Offer professional services' },
] as const

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { role: 'member' },
  })

  const selectedRole = watch('role')

  const onSubmit = async () => {
    setIsLoading(true)
    await new Promise((r) => setTimeout(r, 1500))
    window.location.href = '/dashboard'
  }

  return (
    <motion.div variants={staggerChildren} initial="hidden" animate="visible">
      <motion.div variants={fadeUp}>
        <h1 className="font-syne text-2xl font-extrabold text-foreground">Join SheHub 🌸</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Create your free account and start growing today
        </p>
      </motion.div>

      <motion.div variants={fadeUp} className="mt-6">
        {/* Role selection */}
        <p className="mb-3 text-sm font-medium text-foreground">I am a...</p>
        <div className="grid grid-cols-3 gap-2 mb-6">
          {ROLES.map((role) => (
            <button
              key={role.id}
              type="button"
              onClick={() => setValue('role', role.id)}
              className={cn(
                'flex flex-col items-center rounded-xl border-2 p-3 text-center transition-all text-xs',
                selectedRole === role.id
                  ? 'border-rose bg-rose/5 text-rose'
                  : 'border-border text-muted-foreground hover:border-rose/30'
              )}
            >
              {selectedRole === role.id && <Check className="h-3 w-3 mb-1 text-rose" />}
              <span className="font-semibold">{role.label}</span>
              <span className="text-[10px] mt-0.5 leading-tight opacity-70">{role.desc}</span>
            </button>
          ))}
        </div>

        <GlassCard className="p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="displayName">Full Name</Label>
                <Input id="displayName" placeholder="Jane Doe" {...register('displayName')} />
                {errors.displayName && <p className="text-xs text-red-500">{errors.displayName.message}</p>}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="username">Username</Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">@</span>
                  <Input id="username" placeholder="janedoe" className="pl-7" {...register('username')} />
                </div>
                {errors.username && <p className="text-xs text-red-500">{errors.username.message}</p>}
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="email">Email address</Label>
              <Input id="email" type="email" placeholder="hello@example.com" {...register('email')} />
              {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Min. 8 characters"
                  className="pr-10"
                  {...register('password')}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && <p className="text-xs text-red-500">{errors.password.message}</p>}
            </div>

            <p className="text-[11px] text-muted-foreground">
              By joining, you agree to our{' '}
              <Link href="#" className="text-rose hover:underline">Terms</Link> and{' '}
              <Link href="#" className="text-rose hover:underline">Privacy Policy</Link>.
            </p>

            <Button type="submit" className="w-full h-11" disabled={isLoading}>
              {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Creating account...</> : 'Create Free Account'}
            </Button>
          </form>
        </GlassCard>
      </motion.div>

      <motion.p variants={fadeUp} className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{' '}
        <Link href="/auth/login" className="font-semibold text-rose hover:underline">
          Sign in
        </Link>
      </motion.p>
    </motion.div>
  )
}
