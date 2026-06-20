import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, DM_Mono } from 'next/font/google'
import localFont from 'next/font/local'
import './globals.css'

const bricolage = Bricolage_Grotesque({
  variable: '--font-display',
  subsets: ['latin'],
})

const dmMono = DM_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  weight: ['300', '400', '500'],
})

const aeonik = localFont({
  src: [
    {
      path: '../fonts/aeonik/fonnts.com-Aeonik-Regular.ttf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../fonts/aeonik/fonnts.com-Aeonik-Bold.ttf',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-sans',
})

export const metadata: Metadata = {
  title: 'Scaffold · The Toolkit for Vibe Coders',
  description: 'Review code. Debug errors. Generate docs. Store prompts and skills. Everything stored permanently on 0G.',
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0a0e27' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${aeonik.variable} ${dmMono.variable} bg-background`}>
      <body className="antialiased text-foreground">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

