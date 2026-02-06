import React from "react"
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'

import './globals.css'

const _geist = Geist({ subsets: ['latin'] })
const _geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'REMIT - Payroll Software for Nigerian Businesses',
  description: 'Simple payroll software for Nigerian small businesses. Setup in 5 minutes, flat pricing from ₦2,500/month. Multi-level approvals, Paystack integration, and transparent pricing.',
  generator: 'v0.app',
  keywords: ['payroll', 'Nigeria', 'payroll software', 'salary management', 'Paystack'],
  openGraph: {
    title: 'REMIT - Pay Your Team in 3 Clicks',
    description: 'Simple payroll software for Nigerian small businesses',
    type: 'website',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
