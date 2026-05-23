import type { Metadata } from 'next'
import { Syne, DM_Sans } from 'next/font/google'
import './globals.css'

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'SheHub — Connect. Sell. Grow. Together.',
  description:
    'SheHub is a women-only social commerce and networking platform where women entrepreneurs connect, showcase products and services, and grow their businesses.',
  keywords: ['women entrepreneurs', 'social commerce', 'marketplace', 'networking', 'services'],
  openGraph: {
    title: 'SheHub',
    description: 'Connect. Sell. Grow. Together.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable}`} suppressHydrationWarning>
      <body className="min-h-screen bg-background font-dm antialiased">
        {children}
      </body>
    </html>
  )
}
