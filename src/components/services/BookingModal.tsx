'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, CheckCircle2, Loader2, ChevronLeft, ChevronRight } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { UserAvatar } from '@/components/shared/UserAvatar'
import { Service } from '@/types/service'
import { formatPrice } from '@/lib/utils'
import { cn } from '@/lib/utils'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const TIMES = ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM']

interface BookingModalProps {
  service: Service | null
  open: boolean
  onClose: () => void
}

export function BookingModal({ service, open, onClose }: BookingModalProps) {
  const [step, setStep] = useState<'package' | 'date' | 'confirm' | 'success'>('package')
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null)
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const today = new Date()
  const [calMonth, setCalMonth] = useState(today)

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const first = new Date(year, month, 1).getDay()
    const days = new Date(year, month + 1, 0).getDate()
    return { first, days }
  }

  const { first, days } = getDaysInMonth(calMonth)

  const handleConfirm = async () => {
    setIsLoading(true)
    await new Promise((r) => setTimeout(r, 1500))
    setIsLoading(false)
    setStep('success')
  }

  const pkg = service?.packages.find((p) => p.id === selectedPackage)

  if (!service) return null

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Book Service</DialogTitle>
        </DialogHeader>

        {/* Provider info */}
        <div className="flex items-center gap-3 rounded-xl bg-muted/50 p-3">
          <UserAvatar user={service.provider} size="md" />
          <div>
            <p className="text-sm font-semibold">{service.provider.displayName}</p>
            <p className="text-xs text-muted-foreground line-clamp-1">{service.title}</p>
          </div>
        </div>

        {/* Steps */}
        {step === 'package' && (
          <div className="space-y-3">
            <p className="text-sm font-semibold text-foreground">Choose a package</p>
            {service.packages.map((pkg) => (
              <button
                key={pkg.id}
                onClick={() => setSelectedPackage(pkg.id)}
                className={cn(
                  'w-full rounded-xl border-2 p-4 text-left transition',
                  selectedPackage === pkg.id ? 'border-rose bg-rose/5' : 'border-border hover:border-rose/30'
                )}
              >
                <div className="flex items-center justify-between mb-1">
                  <p className="font-syne font-bold">{pkg.name}</p>
                  <p className="font-syne text-lg font-bold text-rose">{formatPrice(pkg.price)}</p>
                </div>
                <p className="text-xs text-muted-foreground mb-2">{pkg.description}</p>
                <div className="flex flex-wrap gap-1">
                  {pkg.features.slice(0, 3).map((f) => (
                    <span key={f} className="flex items-center gap-0.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                      <CheckCircle2 className="h-2.5 w-2.5" /> {f}
                    </span>
                  ))}
                </div>
              </button>
            ))}
            <Button className="w-full" disabled={!selectedPackage} onClick={() => setStep('date')}>
              Continue
            </Button>
          </div>
        )}

        {step === 'date' && (
          <div className="space-y-4">
            {/* Calendar */}
            <div className="rounded-xl border border-border p-4">
              <div className="mb-4 flex items-center justify-between">
                <button onClick={() => setCalMonth(new Date(calMonth.getFullYear(), calMonth.getMonth() - 1))} className="p-1 rounded-lg hover:bg-muted">
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <p className="text-sm font-semibold">
                  {calMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </p>
                <button onClick={() => setCalMonth(new Date(calMonth.getFullYear(), calMonth.getMonth() + 1))} className="p-1 rounded-lg hover:bg-muted">
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
              <div className="grid grid-cols-7 gap-1 text-center">
                {DAYS.map((d) => <p key={d} className="text-[10px] font-semibold text-muted-foreground py-1">{d}</p>)}
                {Array.from({ length: first }).map((_, i) => <div key={`empty-${i}`} />)}
                {Array.from({ length: days }).map((_, i) => {
                  const day = i + 1
                  const dateStr = `${calMonth.getFullYear()}-${String(calMonth.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
                  const isPast = new Date(dateStr) < new Date(new Date().toDateString())
                  return (
                    <button
                      key={day}
                      disabled={isPast}
                      onClick={() => setSelectedDate(dateStr)}
                      className={cn(
                        'aspect-square rounded-lg text-xs font-medium transition',
                        selectedDate === dateStr ? 'bg-rose text-white' : isPast ? 'text-muted-foreground opacity-40' : 'hover:bg-rose/10 hover:text-rose'
                      )}
                    >
                      {day}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Time slots */}
            {selectedDate && (
              <div>
                <p className="mb-2 text-sm font-semibold">Choose a time</p>
                <div className="grid grid-cols-4 gap-2">
                  {TIMES.map((t) => (
                    <button
                      key={t}
                      onClick={() => setSelectedTime(t)}
                      className={cn(
                        'rounded-xl border py-2 text-xs font-medium transition',
                        selectedTime === t ? 'border-rose bg-rose/5 text-rose' : 'border-border hover:border-rose/30'
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-2">
              <Button variant="outline" className="flex-1" onClick={() => setStep('package')}>Back</Button>
              <Button className="flex-1" disabled={!selectedDate || !selectedTime} onClick={() => setStep('confirm')}>Continue</Button>
            </div>
          </div>
        )}

        {step === 'confirm' && pkg && (
          <div className="space-y-4">
            <div className="rounded-xl bg-muted/50 p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Package</span>
                <span className="font-semibold">{pkg.name}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Date</span>
                <span className="font-semibold">{selectedDate}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Time</span>
                <span className="font-semibold">{selectedTime}</span>
              </div>
              <div className="flex justify-between text-sm border-t border-border pt-2 mt-2">
                <span className="font-bold">Total</span>
                <span className="font-syne font-bold text-rose text-lg">{formatPrice(pkg.price)}</span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1" onClick={() => setStep('date')}>Back</Button>
              <Button className="flex-1" onClick={handleConfirm} disabled={isLoading}>
                {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Processing...</> : 'Confirm Booking'}
              </Button>
            </div>
          </div>
        )}

        {step === 'success' && (
          <div className="py-4 text-center space-y-4">
            <div className="flex justify-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-emerald-100">
                <CheckCircle2 className="h-10 w-10 text-emerald-600" />
              </div>
            </div>
            <h3 className="font-syne text-xl font-bold">Booking Confirmed! 🎉</h3>
            <p className="text-sm text-muted-foreground">
              Your booking has been sent to {service.provider.displayName}. You&apos;ll receive a confirmation shortly.
            </p>
            <Button className="w-full" onClick={onClose}>Done</Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
