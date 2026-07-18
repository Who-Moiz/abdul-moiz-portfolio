import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from '@/components/ui/sonner'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const siteUrl = 'https://abdulmoiz.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Abdul Moiz — AI Enthusiast & Machine Learning Engineer',
    template: '%s | Abdul Moiz',
  },
  description:
    'Abdul Moiz is a BS Artificial Intelligence student at UMT Lahore passionate about Machine Learning, Deep Learning, NLP, and Generative AI. Explore projects, skills, and experience.',
  keywords: [
    'Abdul Moiz',
    'Artificial Intelligence',
    'Machine Learning Engineer',
    'Deep Learning',
    'NLP',
    'Generative AI',
    'UMT Lahore',
    'AI Portfolio',
    'Data Science',
  ],
  authors: [{ name: 'Abdul Moiz' }],
  creator: 'Abdul Moiz',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    title: 'Abdul Moiz — AI Enthusiast & Machine Learning Engineer',
    description:
      'BS Artificial Intelligence student at UMT Lahore passionate about ML, Deep Learning, NLP, and Generative AI.',
    siteName: 'Abdul Moiz Portfolio',
    images: [
      {
        url: '/abdul-moiz.png',
        width: 1200,
        height: 630,
        alt: 'Abdul Moiz',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abdul Moiz — AI Enthusiast & Machine Learning Engineer',
    description:
      'BS Artificial Intelligence student at UMT Lahore passionate about ML, Deep Learning, NLP, and Generative AI.',
    images: ['/abdul-moiz.png'],
  },
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'dark light',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7f8fa' },
    { media: '(prefers-color-scheme: dark)', color: '#0F172A' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} bg-background`}>
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster position="top-center" richColors />
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
