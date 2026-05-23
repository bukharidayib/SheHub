import Link from 'next/link'
import { Instagram, Twitter, Facebook, Linkedin, Heart } from 'lucide-react'
import { Separator } from '@/components/ui/separator'

const FOOTER_LINKS = {
  Product: [
    { label: 'Marketplace', href: '/marketplace' },
    { label: 'Services', href: '/services' },
    { label: 'Social Feed', href: '/feed' },
    { label: 'Messaging', href: '/messages' },
  ],
  Community: [
    { label: 'Explore Feed', href: '/feed' },
    { label: 'Top Creators', href: '/marketplace' },
    { label: 'Events', href: '#' },
    { label: 'Blog', href: '#' },
  ],
  Resources: [
    { label: 'Help Center', href: '#' },
    { label: 'Seller Guide', href: '#' },
    { label: 'API Docs', href: '#' },
    { label: 'Community Guidelines', href: '#' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Cookie Policy', href: '#' },
    { label: 'Safety Policy', href: '#' },
  ],
}

const SOCIAL_LINKS = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
]

export function LandingFooter() {
  return (
    <footer className="bg-plum text-white/80">
      <div className="container mx-auto max-w-7xl container-padding py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2 font-syne text-xl font-extrabold text-white">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-brand text-white text-sm font-bold">S</div>
              SheHub
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              The premium social commerce platform built exclusively for women entrepreneurs.
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 transition hover:bg-rose hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([group, links]) => (
            <div key={group}>
              <h4 className="mb-4 font-syne text-sm font-semibold uppercase tracking-widest text-white">
                {group}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/60 transition hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-8 bg-white/10" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs text-white/40 sm:flex-row">
          <p>© 2026 SheHub. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="h-3 w-3 fill-rose text-rose" /> for women entrepreneurs
          </p>
        </div>
      </div>
    </footer>
  )
}
