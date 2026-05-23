'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { GlassCard } from '@/components/shared/GlassCard'
import { staggerChildren, fadeUp } from '@/lib/animations'
import { cn } from '@/lib/utils'

export default function OtpPage() {
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [isLoading, setIsLoading] = useState(false)
  const refs = useRef<(HTMLInputElement | null)[]>([])

  const handleChange = (i: number, value: string) => {
    if (!/^\d*$/.test(value)) return
    const next = [...otp]
    next[i] = value.slice(-1)
    setOtp(next)
    if (value && i < 5) refs.current[i + 1]?.focus()
  }

  const handleKeyDown = (i: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[i] && i > 0) refs.current[i - 1]?.focus()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    await new Promise((r) => setTimeout(r, 1500))
    window.location.href = '/auth/reset-password'
  }

  return (
    <motion.div variants={staggerChildren} initial="hidden" animate="visible">
      <motion.div variants={fadeUp}>
        <Link href="/auth/forgot-password" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-rose mb-6">
          <ArrowLeft className="h-4 w-4" />
          Back
        </Link>
        <h1 className="font-syne text-2xl font-extrabold text-foreground">Enter OTP 🔐</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          We sent a 6-digit code to your email. Enter it below.
        </p>
      </motion.div>

      <motion.div variants={fadeUp} className="mt-8">
        <GlassCard className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex justify-center gap-3">
              {otp.map((digit, i) => (
                <input
                  key={i}
                  ref={(el) => { refs.current[i] = el }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(i, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(i, e)}
                  className={cn(
                    'h-14 w-12 rounded-xl border-2 text-center text-xl font-bold transition-all',
                    'focus:border-rose focus:outline-none focus:ring-2 focus:ring-rose/20',
                    digit ? 'border-rose bg-rose/5' : 'border-border bg-white'
                  )}
                />
              ))}
            </div>

            <Button type="submit" className="w-full h-11" disabled={isLoading || otp.some((d) => !d)}>
              {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Verifying...</> : 'Verify Code'}
            </Button>
          </form>

          <p className="mt-4 text-center text-xs text-muted-foreground">
            Didn&apos;t receive it?{' '}
            <button className="font-semibold text-rose hover:underline">Resend code</button>
          </p>
        </GlassCard>
      </motion.div>
    </motion.div>
  )
}
