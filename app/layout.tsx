import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Space_Grotesk, Inter } from 'next/font/google'
import './globals.css'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

const spaceGrotesk = Space_Grotesk({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
})
const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
})

const siteUrl = 'https://lumivex.ai'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Lumivex AI — Innovation at the Peak of Light',
    template: '%s | Lumivex AI',
  },
  description:
    'Lumivex AI builds AI-powered solutions, websites, software systems, mobile applications, and digital products that help businesses succeed.',
  keywords: [
    'Lumivex AI',
    'Artificial Intelligence',
    'Software Development',
    'Web Development',
    'Mobile App Development',
    'UI/UX Design',
    'Cloud Solutions',
    'Cybersecurity',
    'Data Analytics',
  ],
  authors: [{ name: 'Lumivex AI' }],
  creator: 'Lumivex AI',
  generator: 'v0.app',
  openGraph: {
    type: 'website',
    url: siteUrl,
    title: 'Lumivex AI — Innovation at the Peak of Light',
    description:
      'AI-powered solutions, websites, software systems, mobile applications, and digital products that help businesses succeed.',
    siteName: 'Lumivex AI',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lumivex AI — Innovation at the Peak of Light',
    description:
      'AI-powered solutions, websites, software, and digital products for forward-thinking businesses.',
  },
  icons: {
    icon: '/lumivex-logo.png',
    apple: '/lumivex-logo.png',
  },
}

export const viewport = {
  themeColor: '#0F172A',
  colorScheme: 'dark',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`dark ${spaceGrotesk.variable} ${inter.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        <SiteHeader />
        {children}
        <SiteFooter />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
