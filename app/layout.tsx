import './globals.css'
import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/react'

export const metadata: Metadata = {
  title: 'Luxe Boutique — Ultra Luxury Store',
  description: 'A production-ready Next.js 15 + React 19 template tuned for Vercel.',
  metadataBase: new URL('https://example.com'),
  openGraph: {
    title: 'Luxe Boutique',
    description: 'Ultra luxury storefront powered by Next.js 15',
    url: 'https://example.com',
    siteName: 'Luxe Boutique',
    images: [{ url: '/og.jpg', width: 1200, height: 630 }],
    locale: 'fa_IR',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body className="bg-luxe-charcoal text-luxe-ivory antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
