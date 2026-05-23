'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Eye, EyeOff, Loader2, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { GlassCard } from '@/components/shared/GlassCard'
import { staggerChildren, fadeUp } from '@/lib/animations'

export default function ResetPasswordPage() {
  const [show, setShow] = useState({ password: false, confirm: false })
  const [isLoading, setIsLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    await new Promise((r) => setTimeout(r, 1500))
    setSuccess(true)
  }

  return (
    <motion.div variants={staggerChildren} initial="hidden" animate="visible">
      <motion.div variants={fadeUp}>
        <h1 className="font-syne text-2xl font-extrabold text-foreground">
          {success ? 'Password reset! 🎉' : 'Set new password 🔒'}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {success ? 'Your password has been updated successfully.' : 'Choose a strong new password.'}
        </p>
      </motion.div>

      <motion.div variants={fadeUp} className="mt-8">
        {!success ? (
          <GlassCard className="p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              {(['password', 'confirm'] as const).map((field, i) => (
                <div key={field} className="space-y-1.5">
                  <Label htmlFor={field}>{i === 0 ? 'New password' : 'Confirm password'}</Label>
                  <div className="relative">
                    <Input
                      id={field}
                      type={show[field] ? 'text' : 'password'}
                      placeholder="••••••••"
                      className="pr-10"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShow((s) => ({ ...s, [field]: !s[field] }))}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    >
                      {show[field] ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
              ))}
              <Button type="submit" className="w-full h-11" disabled={isLoading}>
                {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Updating...</> : 'Update Password'}
              </Button>
            </form>
          </GlassCard>
        ) : (
          <GlassCard className="p-8 text-center">
            <CheckCircle2 className="mx-auto mb-4 h-16 w-16 text-emerald-500" />
            <Button className="w-full" asChild>
              <Link href="/auth/login">Sign In Now</Link>
            </Button>
          </GlassCard>
        )}
      </motion.div>
    </motion.div>
  )
}
