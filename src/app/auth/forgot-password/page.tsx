'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft, Mail, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { GlassCard } from '@/components/shared/GlassCard'
import { staggerChildren, fadeUp } from '@/lib/animations'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    await new Promise((r) => setTimeout(r, 1500))
    setIsLoading(false)
    setSent(true)
  }

  return (
    <motion.div variants={staggerChildren} initial="hidden" animate="visible">
      <motion.div variants={fadeUp}>
        <Link href="/auth/login" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-rose mb-6">
          <ArrowLeft className="h-4 w-4" />
          Back to sign in
        </Link>
        <h1 className="font-syne text-2xl font-extrabold text-foreground">
          {sent ? 'Check your email 📬' : 'Forgot password?'}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {sent
            ? `We sent a reset link to ${email}. Check your inbox.`
            : "Enter your email and we'll send you a reset link."}
        </p>
      </motion.div>

      <motion.div variants={fadeUp} className="mt-8">
        {!sent ? (
          <GlassCard className="p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="email">Email address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="hello@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" className="w-full h-11" disabled={isLoading}>
                {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Sending...</> : 'Send Reset Link'}
              </Button>
            </form>
          </GlassCard>
        ) : (
          <GlassCard className="p-8 text-center">
            <div className="mb-4 flex justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-rose/10">
                <Mail className="h-8 w-8 text-rose" />
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-6">
              Didn&apos;t receive it? Check your spam folder or try again.
            </p>
            <Button onClick={() => setSent(false)} variant="outline" className="w-full">
              Try again
            </Button>
          </GlassCard>
        )}
      </motion.div>
    </motion.div>
  )
}
