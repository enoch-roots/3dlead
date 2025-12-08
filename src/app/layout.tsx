import type { Metadata } from 'next'
import { DM_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import TopNav from '@/components/TopNav'

/**
 * DM Sans - Primary brand font
 * A geometric sans-serif with excellent readability, used for both display and body text.
 * Provides a modern, approachable feel that balances professionalism with warmth.
 */
const dmSans = DM_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
  weight: ['400', '500', '600', '700'],
})

/**
 * JetBrains Mono - Monospace font for technical elements
 * Used for code snippets, data displays, and technical specifications.
 */
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
  weight: ['400', '500'],
})

export const metadata: Metadata = {
  title: 'Blanket | Luxury Sleep Technology',
  description: 'Experience revolutionary sleep with advanced wellness technology. Discover our premium sleep products designed for deep, restorative rest.',
  keywords: ['sleep technology', 'wellness', 'sleep aid', 'luxury sleep', 'grounding', 'vibroacoustic'],
  authors: [{ name: 'Blanket' }],
  openGraph: {
    title: 'Blanket | Luxury Sleep Technology',
    description: 'Experience revolutionary sleep with advanced wellness technology.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html 
      lang="en" 
      className={`${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-body antialiased pt-14">
        <TopNav />
        {children}
      </body>
    </html>
  )
}
