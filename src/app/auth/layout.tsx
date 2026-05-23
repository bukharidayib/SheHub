import Link from 'next/link'
import Image from 'next/image'
import { Sparkles, Shield, Users, Star } from 'lucide-react'

const TRUST_ITEMS = [
  { icon: Users, text: '50,000+ women entrepreneurs' },
  { icon: Shield, text: 'Verified & safe community' },
  { icon: Star, text: '4.9/5 average rating' },
  { icon: Sparkles, text: 'Free to get started' },
]

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      {/* Left panel — Brand */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-brand p-10 lg:flex lg:w-1/2">
        {/* Decorative blobs */}
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-plum/30 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lavender/10 blur-3xl" />

        {/* Logo */}
        <Link href="/" className="relative z-10 flex items-center gap-3 font-syne text-2xl font-extrabold text-white">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/20 text-white font-bold text-lg">
            S
          </div>
          SheHub
        </Link>

        {/* Center content */}
        <div className="relative z-10">
          <h2 className="font-syne text-3xl font-extrabold leading-tight text-white md:text-4xl">
            Connect. Sell. Grow.
            <br />
            <span className="text-gold">Together.</span>
          </h2>
          <p className="mt-4 text-base text-white/70 leading-relaxed max-w-md">
            Join thousands of women entrepreneurs building successful businesses in the safest, most empowering community platform.
          </p>

          {/* Trust indicators */}
          <div className="mt-8 space-y-3">
            {TRUST_ITEMS.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/20">
                  <Icon className="h-4 w-4 text-white" />
                </div>
                <span className="text-sm font-medium text-white/90">{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom image strip */}
        <div className="relative z-10 flex -space-x-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-10 w-10 overflow-hidden rounded-full border-2 border-white/50">
              <Image
                src={`https://api.dicebear.com/9.x/avataaars/svg?seed=Auth${i}`}
                alt="Community member"
                width={40}
                height={40}
                unoptimized
              />
            </div>
          ))}
          <div className="flex h-10 items-center pl-4">
            <span className="text-xs font-semibold text-white/80">+49,995 more</span>
          </div>
        </div>
      </div>

      {/* Right panel — Form */}
      <div className="flex flex-1 flex-col items-center justify-center bg-cream px-4 py-10 sm:px-8 lg:px-12">
        {/* Mobile logo */}
        <div className="mb-8 lg:hidden">
          <Link href="/" className="flex items-center gap-2 font-syne text-xl font-extrabold">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-brand text-white font-bold text-sm">
              S
            </div>
            <span>She<span className="gradient-text">Hub</span></span>
          </Link>
        </div>

        <div className="w-full max-w-md">
          {children}
        </div>
      </div>
    </div>
  )
}
